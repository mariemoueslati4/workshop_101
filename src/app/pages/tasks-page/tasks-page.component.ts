import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { TaskListComponent } from '../../components/task-list/task-list.component';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { Task } from '../../models/task.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, RouterLink, TaskListComponent, TaskFormComponent],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.scss'
})
export class TasksPageComponent {
  showForm = false;

  tasks$ = this.taskService.tasks$;
  loading$ = this.taskService.loading$;
  error$ = this.taskService.error$;

  constructor(private taskService: TaskService) {}

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  addTask(task: Task): void {
    this.taskService.addTask(task);
    this.showForm = false;
  }

  updateStatus(task: Task): void {
    this.taskService.updateTask(task);
  }
}
