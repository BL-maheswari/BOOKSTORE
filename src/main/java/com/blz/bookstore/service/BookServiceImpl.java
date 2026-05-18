package com.blz.bookstore.service;

import com.blz.bookstore.model.Book;
import com.blz.bookstore.repository.BookRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookServiceImpl
        implements BookService {

    @Autowired
    private BookRepository repository;

    @Override
    public List<Book> getAllBooks() {

        return repository.findAll();

    }

    @Override
    public Book getBookById(Long id) {

        return repository.findById(id).orElse(null);

    }

    @Override
    public Book addBook(Book book) {

        return repository.save(book);

    }

    @Override
    public Book updateBook(Long id, Book book) {

        Book existingBook =
                repository.findById(id).orElse(null);

        if(existingBook != null) {

            existingBook.setTitle(book.getTitle());
            existingBook.setAuthor(book.getAuthor());
            existingBook.setPrice(book.getPrice());
            existingBook.setImage(book.getImage());
            existingBook.setCategory(book.getCategory());
            existingBook.setDescription(book.getDescription());

            return repository.save(existingBook);
        }

        return null;
    }

    @Override
    public void deleteBook(Long id) {

        repository.deleteById(id);

    }
}