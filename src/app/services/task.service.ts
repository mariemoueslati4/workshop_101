import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, finalize, map, tap } from 'rxjs/operators';
import { Task } from '../models/task.model';
import { TaskApiService } from './task-api.service';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  tasks$ = this.tasksSubject.asObservable();
  loading$ = this.loadingSubject.asObservable();
  error$ = this.errorSubject.asObservable();

  constructor(private api: TaskApiService) {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.api
      .getTasks()
      .pipe(
        tap((tasks) => this.tasksSubject.next(tasks)),
        catchError(() => {
          this.errorSubject.next('Unable to load tasks. Please try again.');
          return of([] as Task[]);
        }),
        finalize(() => this.loadingSubject.next(false))
      )
      .subscribe();
  }

  addTask(task: Task): void {
    const next = [...this.tasksSubject.value, task];
    this.tasksSubject.next(next);
    this.api.saveTask(task).subscribe();
  }

  updateTask(updated: Task): void {
    const next = this.tasksSubject.value.map((task) => (task.id === updated.id ? updated : task));
    this.tasksSubject.next(next);
    this.api.saveTask(updated).subscribe();
  }

  deleteTask(taskId: number): void {
    const next = this.tasksSubject.value.filter((task) => task.id !== taskId);
    this.tasksSubject.next(next);
    this.api.deleteTask(taskId).subscribe();
  }

  getTaskById(taskId: number): Observable<Task | undefined> {
    return this.tasks$.pipe(map((tasks) => tasks.find((task) => task.id === taskId)));
  }
}
