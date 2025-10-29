import { Component } from '@angular/core';

@Component({
  selector: 'app-book',
  imports: [],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent {
  book = {
    title: 'The shining',
    author: 'Stephen King',
    image: 'https://m.media-amazon.com/images/I/91U7HNa2NQL._AC_UF1000,1000_QL80_.jpg',
    favorite: false
  }

  switchFavorite() {
    this.book.favorite = !this.book.favorite;
  }
}
