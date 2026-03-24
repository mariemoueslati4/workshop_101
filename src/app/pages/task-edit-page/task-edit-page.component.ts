import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { map, switchMap } from 'rxjs/operators';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-edit-page',
  standalone: true,
  imports: [CommonModule, RouterLink, TaskFormComponent],
  templateUrl: './task-edit-page.component.html',
  styleUrl: './task-edit-page.component.scss'
})
export class TaskEditPageComponent {
  task$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) => this.taskService.getTaskById(id))
  );

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  save(task: Task): void {
    this.taskService.updateTask(task);
    this.router.navigate(['/tasks', task.id]);
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}
