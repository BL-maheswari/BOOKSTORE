import { Component, OnInit } from '@angular/core';

import { CommonModule, NgOptimizedImage }
from '@angular/common';

import { BookService }
from '../../services/book/bookService';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [
    CommonModule,NgOptimizedImage
  ],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent
implements OnInit {

  books: any[] = [];

  constructor(
    private bookService: BookService
  ) { }

  ngOnInit(): void {

    this.getAllBooks();

  }

  getAllBooks() {

    this.bookService
      .getBooks()
      .subscribe({

        next: (response) => {

          console.log(response);

          this.books = response;

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

  deleteBook(id: number) {

    this.bookService
      .deleteBook(id)
      .subscribe({

        next: () => {

          alert("Book Deleted");

          this.getAllBooks();

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

}