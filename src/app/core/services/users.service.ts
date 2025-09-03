import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay, map, catchError } from 'rxjs';

export interface User {
  id?: number;
  name: string;
  email: string;
  username?: string; 
 }

export interface Vm {
  loading: boolean;
  error?: any;
  data?: User[];
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<Vm> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      delay(500), 
      map(users => ({
        loading: false,
        error: null,
        data: users
      })),
      catchError(error => of({
        loading: false,
        error: error,
        data: []
      }))
    );
  }

  CreateUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(
      delay(500) 
    );
  }
}


export { UsersService as UserService };
