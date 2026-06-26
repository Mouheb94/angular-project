import { Component } from '@angular/core';
import {  ActivatedRoute, Params, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CanComponentDeactivate } from 'src/app/guards/can-deactivate.guard';

export interface Tab{
  name: string;
  path: string;
}

@Component({
  selector: 'app-pokemon',
  templateUrl: './pokemon.component.html',
  styleUrls: ['./pokemon.component.scss']
})
export class PokemonComponent implements CanComponentDeactivate {
  currentIndex:number=0;
  isEditing = false;
  tabs: Tab[]=[
    {
      name: 'Général',
      path:'./general'
    },
    {
      name: 'Détails',
      path:'./details'
    }
]

  constructor( private router:Router , private activatedRoute :ActivatedRoute){

    this.activatedRoute.params.subscribe((params:Params)=>{
      const indexStr= params['index'];
      const index = parseInt(indexStr);
      this.currentIndex=index;
    });
    this.activatedRoute.queryParams.subscribe((params:Params)=>{
      const isEditingStr= params['isEditing'];
      this.isEditing= isEditingStr&& isEditingStr==='true'? true:false;
    })

    const currentNavigation = this.router.getCurrentNavigation();
    const state=currentNavigation?.extras.state;
    console.log(state)
  };
  canDeactivate () : Observable<boolean> | Promise<boolean> | boolean{
    if (!this.isEditing) return true;
    return confirm('Etes-vous certain de vouloir quitter cette page ?')
  }
  onNavigateButtonClick(){
    this.router.navigate(['/pokemon'],{
      relativeTo:this.activatedRoute
    });
  }
}
