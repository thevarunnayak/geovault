import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { DetailsPage } from './pages/details/details';
import { List } from './pages/list/list';
import { Quiz } from './pages/quiz/quiz';

export const routes: Routes = [
  { path: '', component: HomePage },        // route: /
  { path: 'country/:id', component: DetailsPage }, // route: /detail/:id
  { path: 'list', component: List }, // route: /list
  { path: 'quiz', component: Quiz }, // route: /quiz
  { path: '**', redirectTo: '' }, // fallback to home
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
