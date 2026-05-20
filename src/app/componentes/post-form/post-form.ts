import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './post-form.html',
  styleUrls: ['./post-form.css'],
})
export class PostForm {
  loadingHijo = false;
  errorHijo: string | null = null;

  form = new FormGroup({
    user_id: new FormControl('', [
      Validators.required,
      Validators.pattern(/^(?:[1-9]|[1-4][0-9]|50)$/),
    ]),
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    body: new FormControl('', [Validators.required, Validators.minLength(10)]),
  });

  canSave(): boolean {
    return !this.loadingHijo && this.form.valid;
  }

  submit(): void {
    this.errorHijo = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loadingHijo = true;

    setTimeout(() => {
      this.loadingHijo = false;
      this.form.reset();
    }, 500);
  }
}

