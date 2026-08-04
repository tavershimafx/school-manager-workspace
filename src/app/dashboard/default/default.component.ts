import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { selfRegisterTab } from '@workspace/tab-manager';
import { Store } from '@ngrx/store';
import { IAdminTab } from '@workspace/tab-context';

@Component({
  selector: 'default',
  standalone: false,
  templateUrl: './default.component.html',
  styleUrl: './default.component.css'
})
export class DefaultComponent implements IAdminTab, OnInit {
  name: string = "Dashboard"
  tabId: number
  data: any
  route: string
  isActive: boolean;

  private readonly store = inject(Store);
  constructor(private router: Router) {

    const nav = this.router.currentNavigation();
    this.route = nav?.extras.state?.['route'];
    this.tabId = nav?.extras.state?.['tabId'];
    this.isActive = nav?.extras.state?.['isActive'];

    selfRegisterTab(this);
  }

  ngOnInit(): void {

  }

  executeCommand(command: string, data: any): void {

  }

  loadTabContext(): void {

  }
}
