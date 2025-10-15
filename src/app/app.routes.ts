import { Routes } from '@angular/router';
import { MainComponent } from './components/main/main.component';
import { CharactersComponent } from './components/characters/characters.component';
import { EpisodesComponent } from './components/episodes/episodes.component';
import { error404Component } from './components/shared/error404/error404.component';
import { SeasonsComponent } from './components/seasons/seasons.component';
import { FormularioComponent } from './components/formulario/formulario.component';


export const routes: Routes = [
    {
        path: '', 
        redirectTo: 'main', 
        pathMatch: 'full', 
    },
    {
        path: 'main',
        component: MainComponent 
    },
    {
        path: 'characters',
        component: CharactersComponent,
        pathMatch:'full'
        
    },

    {
        path: 'episodes',
        component: EpisodesComponent,
        pathMatch:'full'
        
    },

  

    {
        path: 'seasons',
        component: SeasonsComponent,
        pathMatch:'full'
        
    },

    {
        path: 'formulario',
        component: FormularioComponent,
        pathMatch:'full'
        
    },




    {
        path: '**',
        component: error404Component,
    },


   





    
    
];
