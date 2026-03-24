import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of, delay } from 'rxjs';
import { Task } from '../models/task.model';

interface TaskDto {
  id: number;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  completed: boolean;
  tags: string[];
}

@Injectable({ providedIn: 'root' })
export class TaskApiService {
  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<TaskDto[]>('assets/tasks.json').pipe(
      map((items) => items.map((item) => this.toTask(item)))
    );
  }

  saveTask(task: Task): Observable<Task> {
    return of(task).pipe(delay(300));
  }

  deleteTask(taskId: number): Observable<number> {
    return of(taskId).pipe(delay(200));
  }

  private toTask(dto: TaskDto): Task {
    return {
      ...dto,
      dueDate: new Date(dto.dueDate)
    };
  }
}
