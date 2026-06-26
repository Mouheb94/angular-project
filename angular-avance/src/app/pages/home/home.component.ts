import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, delay } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';
import { Pokemon, PokemonService } from 'src/app/services/pokemon.service';

@Component({
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  pokemons: Pokemon []=[];
  currentPokemonName='';
  currentSerch='';
  isLoading= false;
  errorMessage?: string;

  status$ = new BehaviorSubject<string>('not ready');

    constructor(private pokemonService:PokemonService, public authService:AuthService, private router:Router){
      setTimeout(() => {
        this.status$.next('ready');
      }, 4000);
      this.getPokemons();
    }

    getPokemons(){
      this.isLoading= true;
        this.pokemonService.getPokemons()
        .pipe(delay(2000))
        .subscribe({
          next:((pokemons:Pokemon[])=>{
            this.pokemons =pokemons;
            this.isLoading=false;
          }
        ),
        error:(error: HttpErrorResponse)=>{
          this.errorMessage=error.error.error;
          this.isLoading=false;
        }
        });
    }


  onDeletePokemon(index:number){
    this.pokemonService.deletePokemon(index)
  }
  onAddPokemonClick(){
    this.pokemonService.addPokemon(this.currentPokemonName)
  }
  login(){
    this.authService.login();
  }
  logout(){
    this.authService.logout();
  }
  goToPokemonPage(index:number){
    this.router.navigate(['/pokemon',index],{
      state:{
        pokemon: this.pokemons[index],
      }
    });
  }
}
