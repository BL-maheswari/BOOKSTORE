import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { Home } from './components/home/home';
import { AddBookComponent } from './components/add-book/add-book';
import { BookListComponent } from './components/book-list/book-list';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
  path: 'add-book',
  component: AddBookComponent
},
{
  path: 'book-list',
  component: BookListComponent
}

];