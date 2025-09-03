import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { UsersService, User } from '../../core/services/users.service';

@Component({
  selector: 'app-create-users',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    CommonModule, 
    //RouterLink,
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule, 
    MatIconModule, 
    MatProgressSpinnerModule, 
   
  ],
  templateUrl: './create-users.html',
  styleUrls: ['./create-users.css']
})
export class CreateUsers {
  private userService = inject(UsersService);
  fb = new FormBuilder();
  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    userName: ['', [Validators.required, Validators.minLength(3)]],
  });

  creating = false;
  message = '';

  onCreate() {
    if (this.form.invalid) {
      return;
    }
    this.creating = true;
    this.message = '';

    this.userService.CreateUser(this.form.getRawValue()).subscribe({
      next: (user: User) => {
        this.creating = false;
        this.message = `Usuario creado: ${user.name} (${user.email})`;
        this.form.reset();
      },
      error: (err: any) => {
        this.creating = false;
        this.message = `Error al crear: ${err.message}`;
      }
    });
  }
}
