import { Injectable } from '@angular/core';

import { HttpClient }
from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class UserService {

  baseUrl =
   'http://localhost:8080/users/';

  constructor(
    private http: HttpClient
  ) {}

  // REGISTER API
  register(data: any){

    return this.http.post(
      this.baseUrl +'register',
      data
    );
  }

  // LOGIN API
  login(data: any){

    return this.http.post(
      this.baseUrl +'login',
      data
    );
  }
}