import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TaskCardComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Output() taskStatusChanged = new EventEmitter<Task>();

  filterText = '';

  get filteredTasks(): Task[] {
    const term = this.filterText.toLowerCase().trim();
    if (!term) {
      return this.tasks;
    }

    return this.tasks.filter((task) =>
      [task.title, task.description, task.tags.join(' ')].some((value) =>
        value.toLowerCase().includes(term)
      )
    );
  }

  trackById(index: number, task: Task): number {
    return task.id;
  }

  onStatusChanged(task: Task): void {
    this.taskStatusChanged.emit(task);
  }
}
