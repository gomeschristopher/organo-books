import { Component, input } from '@angular/core';
import { BookComponent } from "../book/book.component";
import { books } from '../../mock-books';
import { GenderBook } from '../book/book';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-gender',
  imports: [
    BookComponent, 
    CommonModule,
  ],
  templateUrl: './book-gender.component.html',
  styleUrl: './book-gender.component.scss'
})
export class BookGenderComponent {
  gender = input.required<GenderBook>();
}
