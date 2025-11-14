import { Routes } from '@angular/router';
import { SectionComponent } from './components/section/section.component';
import { PropertiesDetailComponent } from './components/properties-detail/properties-detail.component';

export const routes: Routes = [
    {
        path: '', redirectTo: 'properties', pathMatch: 'full'
    },
    {
        path: 'properties', component: SectionComponent
    },
    {
        path: 'properties/:id', component: PropertiesDetailComponent
    },
    {
        path: '**', redirectTo: 'properties'
    },


];
