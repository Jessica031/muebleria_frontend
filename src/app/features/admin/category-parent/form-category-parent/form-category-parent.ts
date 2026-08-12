import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-form-category-parent   ',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './form-category-parent.html',
})
export class FormParentCategoryComponent implements OnInit {
  isEditMode = false;
  parentCategoryId: string | null = null;

  form = {
    name: '',
    description: '',
    imageFile: null as File | null,
  };

  constructor(private route: ActivatedRoute, private router: Router) {}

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
      this.form.imageFile = input.files[0];
    }
  }

  onSave(): void {
    // TODO: this.parentCategoryService.save(this.form) según isEditMode (create vs update)
    this.router.navigate(['/admin/category-parent']);
  }
}