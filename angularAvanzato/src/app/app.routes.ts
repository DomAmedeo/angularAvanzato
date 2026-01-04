import { Routes } from '@angular/router';
import { Wheater } from './components/wheater/wheater';

export const routes: Routes = [
    {path:"", redirectTo:"home", pathMatch:'full'},
    {component:Wheater, path:"home"},];
