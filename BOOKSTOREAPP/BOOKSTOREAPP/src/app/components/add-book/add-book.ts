import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { BookService }
from '../../services/book/bookService';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-book.html',
  styleUrls: ['./add-book.css']
})
export class AddBookComponent {

  // DECLARE FORM
  bookForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService
  ) {

    // INITIALIZE FORM HERE
    this.bookForm =
      this.fb.nonNullable.group({

        title: [
          '',
          Validators.required
        ],

        author: [
          '',
          Validators.required
        ],

        price: [
          '',
          Validators.required
        ],

        image: [
          '',
          Validators.required
        ],

        category: [
          '',
          Validators.required
        ],

        description: [
          '',
          Validators.required
        ]

      });

  }

  addBook() {

    if (this.bookForm.invalid) {

      alert("Please Fill All Fields");

      return;

    }

    this.bookService
      .addBook(this.bookForm.getRawValue())
      .subscribe({

        next: (response) => {

          console.log(response);

          alert("Book Added Successfully");

          // SAFE RESET
          this.bookForm.setValue({

            title: '',
            author: '',
            price: '',
            image: '',
            category: '',
            description: ''

          });

        },

        error: (error) => {

          console.log(error);

          alert("Failed To Add Book");

        }

      });

  }

}