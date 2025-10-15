import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEpisodes, IEpisodesResponse } from './episodes.model';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class EpisodeService {

  resourceUrl = 'https://futuramaapi.com/api';

  constructor(private http: HttpClient) {}

  
  getAllEpisodes(page: number): Observable<HttpResponse<IEpisodesResponse>> {
    return this.http.get<IEpisodesResponse>(`${this.resourceUrl}/episodes/?page=${page}`, {observe: 'response'});
  }


  getSpecificEpisode(id: number): Observable<HttpResponse<IEpisodes>> {
    return this.http.get<IEpisodes>(`${this.resourceUrl}/episodes/${id}`, {observe: 'response'});
  }
}
