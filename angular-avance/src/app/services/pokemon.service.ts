import { Injectable } from '@angular/core';
import { ApiService, GetPokemonResponse, PostResponse } from './api.service';
import { map, tap } from 'rxjs';
export type PokimonGender= "male"|"female";

export interface LocalPokemon{
  name :string;
  gender :PokimonGender;
  cerationDate:Date;
}
export interface Pokemon extends LocalPokemon{
  id: string;
}
@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  pokemons: Pokemon []=[];

  constructor(private apiService :ApiService) { 
    this.getPokemons();
  }


  addPokemon(name:string){
    const newLocalPokemon: LocalPokemon ={
      name,
      gender: Math.random()<0.5 ? 'male':'female',
      cerationDate: new Date(),
    }
    
    this.apiService.postPokemon(newLocalPokemon)
    .pipe(
      map((res: PostResponse)=>{
        const newPokemon : Pokemon={
          ...newLocalPokemon,
          id: res.name
        }
        return newPokemon
    })
    )
    .subscribe((pokemon:Pokemon)=>{
      this.pokemons.push(pokemon);
  })
  }
  deletePokemon(index:number){
    this.apiService.deletePokemon(this.pokemons[index].id).subscribe(()=>{
      this.pokemons.splice(index,1);
    });
  }
  getPokemons(){
    return this.apiService.getPokemon()
    .pipe(
      map((res:GetPokemonResponse)=>{
        const pokemons :Pokemon[]=[];
        Object.entries(res).forEach(([id,pokemon])=>{
          pokemons.push({
            ...pokemon,
            id
          });
      });
      return pokemons;
      }),
      tap((pokemons :Pokemon[])=>{
        this.pokemons=pokemons;
      })
    );
  }
}
