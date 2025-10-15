import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ISeasonResponse, ISeasons } from './seasons.model';



@Injectable({
  providedIn: 'root'
})
export class SeasonService {

  resourceUrl = 'https://futuramaapi.com/api/seasons';

  constructor(private http: HttpClient) { }

  getAllSeasons(page: number): Observable<HttpResponse<ISeasonResponse>> {
      return this.http.get<ISeasonResponse>(`${this.resourceUrl}?page=${page}`, {observe: 'response'});
    }

  getSpecificSeason(id: number): Observable<HttpResponse<ISeasons>> {
      return this.http.get<ISeasons>(`${this.resourceUrl}/${id}`, {observe: 'response'});
    }
}