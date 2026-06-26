import { NgModule } from "@angular/core";
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { PokemonComponent } from './pages/pokemon/pokemon.component';
import { GeneralComponent } from './pages/pokemon/general/general.component';
import { DetailsComponent } from './pages/pokemon/details/details.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { AuthGuard } from "./guards/auth.guard";
import { CanDeactivateGuard } from "./guards/can-deactivate.guard";
import { ErrorComponent } from "./pages/error/error.component";
import { LoginTemplateDrivenComponent } from "./pages/login-template-driven/login-template-driven.component";
import { LoginModelDrivenComponent } from "./pages/login-model-driven/login-model-driven.component";

const routes: Routes=[
    {
      path:'',
      component:HomeComponent 
    },
    {
      path:'loging-template-driven-form',
      component:LoginTemplateDrivenComponent
    },
    {
      path:'pokemon/:index',
      canActivate:[AuthGuard],
      canDeactivate:[CanDeactivateGuard],
      component:PokemonComponent,
      children:[
        {
          path:'',
          redirectTo:'general',
          pathMatch:'full'
    
        },
        {
          path:'general',
          component:GeneralComponent
    
        },
        {
          path:'details',
          component:DetailsComponent,
          
        }
      ]
    },
    {
      path:'not-found',
      component: ErrorComponent,
      data:{message:'page introuvable'}
    },
    // {
    //   path:'not-found',
    //   component: NotFoundComponent
    // },
    {
      path:'**',
      redirectTo:'/not-found'
    }
    
    ];
@NgModule({
    imports:[
        RouterModule.forRoot(routes),
    ],
    exports:[
        RouterModule
    ]
})
export class AppRoutingModule{

}