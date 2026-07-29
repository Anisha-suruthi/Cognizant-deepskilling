import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  // 11. Property for string interpolation
  portalName: string = 'Student Course Portal';

  // 12. Property binding flag to enable/disable button
  isPortalActive: boolean = true;

  // 13. Event binding target message property
  message: string = '';

  // 14. Two-way binding property using [(ngModel)]
  searchTerm: string = '';

  // Stats row hardcoded/simulated data
  coursesAvailable: number = 12;
  enrolledCount: number = 3;
  gpa: number = 3.8;

  // Code comment required by Hands-On 2 Step 15:
  /**
   * BINDING DIFFERENCE EXPLANATION:
   * 1. [property] (One-Way Binding, Component -> DOM):
   *    Passes data down from the TypeScript component class to the DOM element property or directive input.
   *    Changes in the DOM do NOT update the component property automatically.
   *    Example: <button [disabled]="!isPortalActive">
   *
   * 2. [(ngModel)] (Two-Way Data Binding, DOM <-> Component):
   *    Combines property binding [ngModel] and event binding (ngModelChange).
   *    It synchronizes data bidirectionally: updating the UI input updates the component property,
   *    and changing the component property updates the UI input.
   *    Example: <input [(ngModel)]="searchTerm">
   */

  // 16. Lifecycle hook: ngOnInit
  ngOnInit(): void {
    // Simulating loading course stats count
    console.log('HomeComponent initialised — courses loaded');
  }

  // 17. Lifecycle hook: ngOnDestroy
  ngOnDestroy(): void {
    console.log('HomeComponent destroyed');
  }

  // 13. Event binding handler
  onEnrollClick(): void {
    this.message = 'Enrollment opened!';
  }
}
