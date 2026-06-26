import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Pokemon } from 'src/app/services/pokemon.service';


@Component({
  selector: 'app-pokemon-item',
  templateUrl: './pokemon-item.component.html',
  styleUrls: ['./pokemon-item.component.scss']
})
export class PokemonItemComponent {
  @Input()pokemon?: Pokemon;
  @Output() delete = new EventEmitter();
  onPokemonDelete(){
    this.delete.emit();
  }
}
