import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',            // The HTML tag used to render this component (<app-root></app-root>)
  standalone: true,                // Declares it as a standalone component (Angular 17+)
  imports: [
    CommonModule,                  // Gives access to built-in directives like *ngIf and *ngFor
    RouterOutlet                   // Enables routing display for navigating pages
  ],
  templateUrl: './app.component.html', // Path to the layout structure
  styleUrls: ['./app.component.css']   // Path to private component styles
})
export class AppComponent implements OnInit {
  // Application properties (Variables)
  title = 'my-angular-app';
  isLoaded = false;

  constructor() {
    // Used for Dependency Injection (e.g., injecting services)
  }

  ngOnInit(): void {
    // Logic that runs immediately when the component loads
    this.initializeApplication();
  }

  initializeApplication(): void {
    this.isLoaded = true;
    console.log(`${this.title} successfully initialized.`);
  }
}
