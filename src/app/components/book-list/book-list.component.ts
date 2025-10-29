import { Component, OnInit } from '@angular/core';
import { Book, GenderBook } from '../book/book';
import { books } from '../../mock-books';
import { BookGenderComponent } from "../book-gender/book-gender.component";

@Component({
  selector: 'app-book-list',
  imports: [BookGenderComponent],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss'
})
export class BookListComponent implements OnInit {
  genders: GenderBook[] = [];
  booksByGender: Map<string, Book[]> = new Map();

  ngOnInit(): void {
    //this.booksByGender = new Map();

    books.forEach(book => {
      const genderId = book.gender.id;
      if (!this.booksByGender.has(genderId)) {
        this.booksByGender.set(genderId, []);
      }
      this.booksByGender.get(genderId)?.push(book);
    });

    this.genders = [
      {
        id: 'romance',
        value: "Romance",
        books: this.booksByGender.get("romance") ?? []
      },
      {
        id: 'mistery',
        value: 'Mistério',
        books: this.booksByGender.get("mistery") ?? []
      },
      {
        id: 'fantasy',
        value: 'Fantasia',
        books: this.booksByGender.get("fantasy") ?? []
      },
      {
        id: 'science-ficton',
        value: 'Ficção Científica',
        books: this.booksByGender.get("science-ficton") ?? []
      },
      {
        id: 'tech',
        value: 'Técnicos',
        books: this.booksByGender.get("tech") ?? []
      },
    ]
  }
}
