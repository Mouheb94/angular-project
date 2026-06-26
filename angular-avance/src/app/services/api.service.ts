import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LocalPokemon, Pokemon } from './pokemon.service';
import { catchError, throwError } from 'rxjs';

export interface PostResponse{
    name: string
}

export interface GetPokemonResponse{
  [key: string]: LocalPokemon;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl='https://angular-avance-7beab-default-rtdb.europe-west1.firebasedatabase.app'
  constructor(private httpClient : HttpClient) {

   }
   catchError(error:HttpErrorResponse){
    alert(error.error.error);
    return throwError(()=>error)
  }
   postPokemon(pokemon:LocalPokemon){
    return this.httpClient.post<PostResponse>(`${this.apiUrl}/pokemons.json`,pokemon)
    .pipe(catchError(this.catchError),
    );
   }
   getPokemon(){
    return this.httpClient.get<GetPokemonResponse>(`${this.apiUrl}/pokemons.json`)
    .pipe(catchError(this.catchError));
   }
   deletePokemon(id: string){
    return this.httpClient.delete(`${this.apiUrl}/pokemons/${id}.json`)
    .pipe(catchError(this.catchError));
   }

}
