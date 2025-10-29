import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Book } from './book';

@Component({
  selector: 'app-book',
  imports: [CommonModule],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent {
  book = input.required<Book>();

  switchFavorite() {
    this.book().favorite = !this.book().favorite;
  }
}
