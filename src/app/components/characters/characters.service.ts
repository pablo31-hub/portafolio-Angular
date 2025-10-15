import { HttpClient, HttpParams, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ICharacter, ICharacterFilter, ICharacterResponse } from "./characters.model";

@Injectable({
  providedIn: 'root'
})
export class CharacterService {

  resourceUrl = 'https://futuramaapi.com/api';

  constructor(private http: HttpClient) {}

  getAllCharacters(page: number): Observable<HttpResponse<ICharacterResponse>> {
    return this.http.get<ICharacterResponse>(`${this.resourceUrl}/characters?page=${page}`, {observe: 'response'});
  } 

  getCharacter(id: number): Observable<HttpResponse<ICharacter>> {
    return this.http.get<ICharacter>(`${this.resourceUrl}/characters/${id}`, {observe: 'response'});
  }

  getCharactersByFilters(filters: ICharacterFilter): Observable<HttpResponse<ICharacterResponse>> {
    let params = new HttpParams();
  
    if (filters.gender) params =params.set('gender',filters.gender );
    if (filters.status) params =params.set( 'status',filters.status );
    if (filters.species) params =params.set( 'species',filters.species )

  return this.http.get<ICharacterResponse>(`${this.resourceUrl}/characters`, {
    params,
    observe: 'response'

  });
 

  
}

getSpecificCharacter(name: string): Observable<HttpResponse<ICharacterResponse>> {
  return this.http.get<ICharacterResponse>(`${this.resourceUrl}/characters/?query=${name}`, {observe: 'response'});
}

  }

 


    
    




