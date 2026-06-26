import { Pipe, PipeTransform } from '@angular/core';
import { Pokemon } from '../services/pokemon.service';

@Pipe({
  name: 'serchPokemon',
  pure:false
})
export class SerchPokemonPipe implements PipeTransform {

  transform(pokemons: Pokemon[], serchText:string): Pokemon[] {
    if(!serchText) return pokemons;
    return pokemons.filter((pokemon)=>{
      return pokemon.name.includes(serchText)
    });
  }

}
