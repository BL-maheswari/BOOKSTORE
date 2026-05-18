package com.blz.bookstore.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.blz.bookstore.model.Book;

public interface BookRepository
        extends JpaRepository<Book, Long> {

}