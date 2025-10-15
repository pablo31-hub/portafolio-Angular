import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ISeasonResponse, ISeasons } from './seasons.model';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { SeasonService } from './seasons.service';
import { NgFor, NgIf } from '@angular/common';
import { HttpResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-seasons',
  standalone: true,
  imports: [TableModule, PaginatorModule,NgFor, FormsModule],
  templateUrl: './seasons.component.html',
  styleUrl: './seasons.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class SeasonsComponent implements OnInit {

  seasons?: ISeasons[];
  totalRecords = 0;
  rows = 20;
  currentPage: number = 1;

  season='';
  

  constructor(private seasonService: SeasonService)
  {}

  ngOnInit(): void {
    this.getAllSeasons();
  }

  getAllSeasons(): void {
    this.seasonService.getAllSeasons(this.currentPage).subscribe({
      next: (res:HttpResponse<ISeasonResponse>) => {
        console.log('Resouesta: ', res.body);
        if(res.body){
        this.seasons = res.body!.items;
        }
      }
    })
  }


  searchSeason(): void {
    if (this.season !== '') {
      this.seasonService.getSpecificSeason(Number(this.season)).subscribe({
       next: (res) => {
        if (res.body){
          this.seasons = [res.body];
          this.totalRecords=1;
         }
       }
      });
    }else {
      this.getAllSeasons();
    }
}
}
