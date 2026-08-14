import { Routes } from '@angular/router';
import { Show } from './pages/show/show';
import { Landmarks } from './pages/landmarks/landmarks';
export const routes: Routes = [
    { path: '', component: Landmarks },
    { path: 'show', component: Show },
];
