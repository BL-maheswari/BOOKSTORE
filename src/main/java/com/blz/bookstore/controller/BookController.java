package com.blz.bookstore.controller;

import com.blz.bookstore.model.Book;
import com.blz.bookstore.service.BookService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/books")
@CrossOrigin("*")
public class BookController {

    @Autowired
    private BookService service;

    @GetMapping
    public List<Book> getAllBooks() {

        return service.getAllBooks();

    }

    @GetMapping("/{id}")
    public Book getBookById(@PathVariable Long id) {

        return service.getBookById(id);

    }

    @PostMapping
    public Book addBook(@RequestBody Book book) {

        return service.addBook(book);

    }

    @PutMapping("/{id}")
    public Book updateBook(
            @PathVariable Long id,
            @RequestBody Book book) {

        return service.updateBook(id, book);

    }

    @DeleteMapping("/{id}")
    public String deleteBook(@PathVariable Long id) {

        service.deleteBook(id);

        return "Book Deleted Successfully";

    }
}