import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-investments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './investments.component.html',
  styleUrls: ['./investments.component.scss']
})
export class InvestmentsComponent {
  form: FormGroup;
  submittedMessage: string = '';

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      assetType: ['', Validators.required],
      quantity: [0, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(1)]],
    });
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('New Investment:', this.form.value);
      this.submittedMessage = '✅ Investment submitted successfully!';
      this.form.reset();
      setTimeout(() => {
        this.submittedMessage = '';
      }, 3000);
    }
  }

  onReset() {
    this.form.reset({
      assetType: '',
      quantity: 0,
      price: 0
    });
    this.submittedMessage = '';
  }
}
