import { Component, ElementRef, EventEmitter, HostListener, Input, Optional, Output, Self } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { IKeyValue } from '@models/app.models';


export interface SelectOption {
  value: any;
  label: string;
}

@Component({
  selector: 'group-select',
  standalone: false,
  templateUrl: './group-select.component.html',
  styleUrl: './group-select.component.css',
})
export class GroupSelectComponent {
  @Input() icon?: string;
  @Input() labelPrefix: string = 'Action Type';
  //@Input() options: SelectOption[] = [];
  //@Input() selectedValue: any = null;
  //@Output() selectedValueChange = new EventEmitter<any>();

  isOpen = false;

  //constructor(private elementRef: ElementRef) {}
  
  constructor(@Self() @Optional() public controlDir: NgControl, private elementRef: ElementRef) {
    if (this.controlDir) {
      // Manually link the value accessor to this class
      this.controlDir.valueAccessor = this;
    }
  }

  /**
   * A text label for the input
   */
  @Input("label") label?: string

  /**
   * A text boolean flag to show either the light or dark version. Defaults to true
   */
  @Input("light") light: boolean = true
  
  /**
   * A text boolean flag which determines to show a slimer control with py-2 instead of py-3. Defaults to false
   */
  @Input("small") small: boolean = false

  /**
   * The placeholder for the input
   */
  @Input() placeholder?: string

  innerOptions: IKeyValue[] | null = []
  /**
   * The options for the control
   */
  @Input() get options(): IKeyValue[] | null{
    return this.innerOptions
  }

  set options(v: IKeyValue[] | null){
    this.innerOptions = v
  }

   /**
   * Determines if validation messages and symbols should be displayed
   */  
  svl: boolean = false
  @Input()  get showValidation(): boolean {
    return this.svl;
  };

  //set accessor including for validation
  set showValidation(v: boolean | undefined) {
    this.svl = v?? false
    if (this.svl === true) {
      this.showVal = !this.controlDir.valid
    }
  }
  
  showVal?: boolean | null = false

  @Input("disabled") disabled = false;

  // #region NgModel template definiton

  //Placeholders for the callbacks which are later provided
  //by the Control Value Accessor
  onTouchedCallback: () => void = () => { };
  onChangeCallback: (_:any) => void = () => { };

  private innerValue:any;
  //get accessor
  get value(): any {
      return this.innerValue;
  };

  //set accessor including call the onchange callback
  set value(v: any) {
      if (v !== this.innerValue) {
          this.innerValue = v;
          this.onChangeCallback(v);
          
        if (this.svl) { this.showVal = !this.controlDir.valid }
        else { this.showVal = false }
      }
  }

  //From ControlValueAccessor interface
  writeValue(value: any) {
      if (value !== this.innerValue) {
          this.innerValue = value;
      }
  }

  //From ControlValueAccessor interface
  registerOnChange(fn: any) {
      this.onChangeCallback = fn;
  }

  //From ControlValueAccessor interface
  registerOnTouched(fn: any) {
      this.onTouchedCallback = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
  //#endregion
  
  // Automatically closes the dropdown when clicking anywhere else on the screen

  @HostListener('document:click', ['$event.target'])
  onClickOutside(element: any) {
    const clickedInside = this.elementRef.nativeElement.contains(element);
    if (!clickedInside) {
      this.isOpen = false;
    }
  }



  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
  }

  selectOption(option: IKeyValue): void {
    this.value = option.value;
    //this.selectedValueChange.emit(this.selectedValue);
    this.isOpen = false;
  }

  // Returns the label matching the current selection, fallback to 'All'
  get currentLabel(): string | undefined {
    const matched = this.options?.find(opt => opt.value === this.value);
    return matched?.value;
  }
}
