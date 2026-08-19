import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-form-category-parent',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './form-category-parent.html',
})
export class FormParentCategoryComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  isEditMode = false;
  parentCategoryId: string | null = null;

  form = this.formBuilder.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    imageFile: this.formBuilder.control<File | null>(null),
  });

  ngOnInit(): void {
    this.parentCategoryId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.parentCategoryId;

    if (this.isEditMode) {
      // TODO: this.parentCategoryService.getById(this.parentCategoryId).subscribe(cat => this.form = cat);
    }
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.form.controls.imageFile.setValue(input.files[0]);
    }
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // TODO: this.parentCategoryService.save(this.form) según isEditMode (create vs update)
    this.router.navigate(['/admin/category-parent']);
  }
}