import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookGenderComponent } from './book-gender.component';

describe('BookGenderComponent', () => {
  let component: BookGenderComponent;
  let fixture: ComponentFixture<BookGenderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookGenderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookGenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
