import { Routes } from '@angular/router';
import { UsersPage } from './features/users-page/users-page';
import { CreateUsers } from './features/create-users/create-users';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: 'users', component: UsersPage },
  { path: 'users/create', component: CreateUsers },
  { path: '**', redirectTo: '/users' }
];
