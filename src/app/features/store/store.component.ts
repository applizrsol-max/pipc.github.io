import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [NgFor, ReactiveFormsModule],
  templateUrl: './store.component.html',
  styleUrl: './store.component.css',
})
export class StoreComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      employees: this.fb.array([]),
    });

    // Start with one row
    this.addEmployee();
  }

  get employees(): FormArray {
    return this.form.get('employees') as FormArray;
  }

  addEmployee() {
    const row = this.fb.group({
      name: ['', Validators.required],
      designation: ['', Validators.required],
      department: ['', Validators.required],
      duration: ['', Validators.required],
      purpose: ['', Validators.required],
      submissionDate: ['', Validators.required],
      approvedAmount: ['', Validators.required],
      forwardDetails: ['', Validators.required],
    });

    this.employees.push(row);
  }

  removeEmployee(index: number) {
    this.employees.removeAt(index);
  }

  submit() {
    console.log(this.form.value);
  }
}
