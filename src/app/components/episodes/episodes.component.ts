import { Component, OnInit } from '@angular/core';
import { EpisodeService } from './episode.service';
import { IEpisodes } from './episodes.model';
import { TableModule } from 'primeng/table';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { FormsModule } from '@angular/forms';




@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [TableModule, PaginatorModule, FormsModule],
  templateUrl: './episodes.component.html',
  styleUrl: './episodes.component.scss',
  providers: [DialogService]
})
export class EpisodesComponent implements OnInit {
  episodes?: IEpisodes[];
  totalRecords = 0;
  rows = 20;
  currentPage: number = 1;
  modalRef:DynamicDialogRef|undefined;
  
  id='';
  
  constructor(private episodeService: EpisodeService, public dialogService: DialogService){}

  ngOnInit(): void {
    this.getAllEpisodes();
  }

  getAllEpisodes(): void {
    this.episodeService.getAllEpisodes(this.currentPage).subscribe({
      next: (res) => {
        this.episodes = res.body!.items;
        this.totalRecords = res.body!.total;
      }
    })
  }

  onPageChange(event: PaginatorState): void {
    this.currentPage = (event.page ?? 0) + 1;
    this.getAllEpisodes();
  }

  searchEpisode(): void {
    if (this.id !== '') {
      this.episodeService.getSpecificEpisode (Number(this.id)).subscribe({
       next: (res) => {
         if (res.body){
          this.episodes = [res.body];
          this.totalRecords=1;
         }
       }
      });
    }else {
      this.getAllEpisodes();
    }


  
    } 
  }
  

  
  



 


