import {Component, input} from '@angular/core';
import {CategoryResponse} from '@features/categories/models/category-response.model';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-categories-list',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './categories-list.component.html',
  styleUrl: './categories-list.component.scss',
})
export class CategoriesListComponent {
  categories = input.required<CategoryResponse[]>();

}
