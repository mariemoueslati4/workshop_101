import { Routes } from '@angular/router';
import { TasksPageComponent } from './pages/tasks-page/tasks-page.component';
import { TaskDetailPageComponent } from './pages/task-detail-page/task-detail-page.component';
import { TaskEditPageComponent } from './pages/task-edit-page/task-edit-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  { path: 'tasks', component: TasksPageComponent },
  { path: 'tasks/:id', component: TaskDetailPageComponent },
  { path: 'tasks/:id/edit', component: TaskEditPageComponent },
  { path: '**', redirectTo: 'tasks' }
];
