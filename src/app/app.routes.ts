import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';

export const routes: Routes = [
    {
        path:'',
        component:MainLayoutComponent,
        children:[
            {
                path:'dashboard',
                loadComponent:()=>import('./features/dashboard/dashboard.component').then(m=>m.DashboardComponent)
            },
            {
                path:'settings',
                loadComponent:()=>import('./features/settings/settings.component').then(m=>m.SettingsComponent)
            },
            {
                path:'users',
                loadComponent:()=>import('./features/users/users.component').then(m=>m.UsersComponent)
            },
            {
                path:"",
                redirectTo:'dashboard',
                pathMatch:"full"
            }
        ]
    }
];
