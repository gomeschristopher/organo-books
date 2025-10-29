export interface Book {
    title: string;
    author: string;
    image: string;
    favorite: boolean;
    gender: GenderBook;
}

export interface GenderBook {
    id: string;
    value: string;
    books: Book[];
}