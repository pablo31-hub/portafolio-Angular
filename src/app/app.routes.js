"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = void 0;
const main_component_1 = require("./components/main/main.component");
const characters_component_1 = require("./components/characters/characters.component");
const episodes_component_1 = require("./components/episodes/episodes.component");
const error404_component_1 = require("./components/shared/error404/error404.component");
const seasons_component_1 = require("./components/seasons/seasons.component");
const formulario_component_1 = require("./components/formulario/formulario.component");
exports.routes = [
    {
        path: '',
        redirectTo: 'main',
        pathMatch: 'full',
    },
    {
        path: 'main',
        component: main_component_1.MainComponent
    },
    {
        path: 'characters',
        component: characters_component_1.CharactersComponent,
        pathMatch: 'full'
    },
    {
        path: 'episodes',
        component: episodes_component_1.EpisodesComponent,
        pathMatch: 'full'
    },
    {
        path: 'seasons',
        component: seasons_component_1.SeasonsComponent,
        pathMatch: 'full'
    },
    {
        path: 'formulario',
        component: formulario_component_1.FormularioComponent,
        pathMatch: 'full'
    },
    {
        path: '**',
        component: error404_component_1.error404Component,
    },
];
