import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { createUserDto, User } from '../models/user';
import { captureError } from 'rxjs/internal/util/errorContext';
const API='https//jsonplaceholder.typicode.com/users';

@Injectable({
  providedIn: 'root'
})
export class Users {

  constructor(private http:HttpClient){  }

  getUsers():Observable<User[]>{
    return this.http.get<User[]>(API)
    .pipe(catchError(this.handleError));
  }

  createUser(dto:createUserDto):Observable<User>{
    return this.http.post<User>(API,dto)
    .pipe(catchError(this.handleError));
  }
  private handleError(err:HttpErrorResponse){
    const errorMessage = `Ha ocurrido un error: ${err.message}`;
    return throwError(()=> new Error(errorMessage));
  }
  
}
