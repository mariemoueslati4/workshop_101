import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task, TaskPriority } from '../../models/task.model';
import { futureDateValidator } from '../../validators/future-date.validator';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent implements OnChanges {
  @Input() task: Task | null = null;
  @Output() formSubmitted = new EventEmitter<Task>();
  @Output() formCancelled = new EventEmitter<void>();

  priorities: TaskPriority[] = ['low', 'medium', 'high'];

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    priority: ['medium' as TaskPriority, Validators.required],
    dueDate: ['', [Validators.required, futureDateValidator]],
    tags: this.fb.array<string>([])
  });

  constructor(private fb: FormBuilder) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['task'] && this.task) {
      this.form.patchValue({
        title: this.task.title,
        description: this.task.description,
        priority: this.task.priority,
        dueDate: this.toInputDate(this.task.dueDate)
      });
      this.tags.clear();
      this.task.tags.forEach((tag) => this.tags.push(this.fb.control(tag)));
    }
  }

  get tags(): FormArray {
    return this.form.get('tags') as FormArray;
  }

  addTag(input: HTMLInputElement): void {
    const value = input.value.trim();
    if (!value) {
      return;
    }
    this.tags.push(this.fb.control(value));
    input.value = '';
  }

  removeTag(index: number): void {
    this.tags.removeAt(index);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.getRawValue();
    const output: Task = {
      id: this.task?.id ?? Date.now(),
      title: formValue.title ?? '',
      description: formValue.description ?? '',
      priority: formValue.priority ?? 'medium',
      dueDate: new Date(formValue.dueDate ?? ''),
      completed: this.task?.completed ?? false,
      tags: (formValue.tags ?? []).filter((tag) => !!tag)
    };

    this.formSubmitted.emit(output);
  }

  cancel(): void {
    this.formCancelled.emit();
  }

  private toInputDate(date: Date): string {
    const iso = new Date(date).toISOString();
    return iso.slice(0, 10);
  }
}
