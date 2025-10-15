import { Component, OnInit } from '@angular/core';
import { ICharacter, ICharacterFilter } from './characters.model';
import { IPagination } from '../utils/pagination.model';
import { CharacterService } from './characters.service';
import { NgIf } from '@angular/common';
import {PaginatorModule,  PaginatorState } from 'primeng/paginator';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CharacterDetailModalComponent } from '../shared/character-detail-modal/character-detail-modal.component';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [NgIf,PaginatorModule,FormsModule],
  templateUrl: './characters.component.html',
  styleUrl: './characters.component.scss',
  providers: [DialogService]
})



export class CharactersComponent implements OnInit{
  characters: ICharacter[] = [];
  info: IPagination | null = null;
  currentPage: number = 1;
  totalRecords = 0;
  rows = 20;
  first = 0;

  modalRef: DynamicDialogRef | undefined;

  gender='';
  status='';
  species='';
  name='';

  

  constructor(private characterService: CharacterService, public dialogService: DialogService){}

  ngOnInit(): void {
    this.getAllCharacters();
  }

  getAllCharacters(): void {
    this.characterService.getAllCharacters(this.currentPage).subscribe({
      next: (res) => {
        this.characters = res.body!.items;
        this.info = res.body!.info;
        this.totalRecords = this.info.count;
        console.log('llamada completada');
        console.log(this.characters);
      }
    });
    }


    onPageChange(event:PaginatorState):void{
      this.currentPage = (event.page ?? 0) + 1;
      this.getAllCharacters();
  }
  showDetails(characterId: number): void {
    this.modalRef = this.dialogService.open(CharacterDetailModalComponent,{
      data: {
        id: characterId
      },
    width: '30vw',
    showHeader: false,
    focusOnShow: false
    });
  }
  
  searchCharacter(): void {
    const filters: ICharacterFilter = {
      gender: this.gender || null,
      status: this.status || null,
      species: this.species || null
    };
  
    this.characterService.getCharactersByFilters(filters).subscribe({
      next: (res) => {
        console.log('Respuesta completa:', res);
        this.characters = res.body?.items?? [];
        console.log('Filtered characters:', this.characters);
      },
    });
  }


  searchCharactername(): void {
    if (this.name !== '') {
      this.characterService.getSpecificCharacter(this.name).subscribe({
       next: (res) => {
         console.log(res.body?.items);
         if (res.body){
          this.characters = res.body.items;
         }
       }
      })
    }
     if (this.name === '') {
      console.log('está vacío');
     }
    }
}
