import {Component, effect, inject, input, OnInit, output} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {PostRequest} from '@features/posts/models/post-request.model';
import {CategoryStateService} from '@state/category-state.service';
import {ValidationMessageComponent} from '@shared/components/validation-message/validation-message.component';

@Component({
  selector: 'app-post-form',
  imports: [
    ReactiveFormsModule,
    ValidationMessageComponent
  ],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.scss',
})
export class PostFormComponent implements OnInit {
  fb = inject(FormBuilder);
  categoryState = inject(CategoryStateService);
  categories = this.categoryState.categories;

  readonly initialData= input<PostRequest | null>(null);
  readonly loading = input(false);
  readonly formSubmitted = output<PostRequest>();

  postForm= this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    content: ['', [Validators.required, Validators.minLength(20)]],
    categoryId: [undefined as unknown as number, [Validators.required]]
  });

  get isDirty(): boolean {
    return this.postForm?.dirty ?? false;
  }

  markAsPristine(): void {
    this.postForm.markAsPristine();
  }

  ngOnInit(): void {
    this.categoryState.loadCategories();

    const data = this.initialData();
    if (!data) return;

    this.postForm.patchValue({
      title: data.title,
      content: data.content,
      categoryId: data.categoryId,
    });

    this.postForm.markAsPristine();
  }

  onSubmit(): void {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }
    this.formSubmitted.emit(this.postForm.getRawValue());
  }



}
