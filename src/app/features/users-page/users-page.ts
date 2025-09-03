import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { UserService, Vm } from '../../core/services/users.service';
import { Observable } from 'rxjs';
import { startWith } from 'rxjs';

@Component({
  selector: 'app-users-page',
  imports: [
    AsyncPipe, 
    CommonModule, 
    //RouterLink,
    MatCardModule, 
    MatProgressSpinnerModule, 
    MatIconModule, 
    MatButtonModule, 
    MatChipsModule
  ],
  templateUrl: './users-page.html',
  styleUrl: './users-page.css'
})
export class UsersPage {
  private userService = inject(UserService);

  vm$: Observable<Vm> = this.userService.getUsers().pipe(
    startWith({ loading: true, data: [], error: undefined })
  );
}
