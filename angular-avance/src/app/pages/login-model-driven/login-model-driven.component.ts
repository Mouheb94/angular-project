import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-login-model-driven',
  templateUrl: './login-model-driven.component.html',
  styleUrls: ['./login-model-driven.component.scss']
})
export class LoginModelDrivenComponent {
  loginForm: FormGroup;
  forbiddenPassword=['1234','azerty'];
  forbiddenEmail=['toto@gmail.com']

  constructor(){
    this.loginForm= new FormGroup({
      userData: new FormGroup({
        email: new FormControl(null, [Validators.required,Validators.email], this.forbiddenEmaildValidator.bind(this)),
        password: new FormControl(null,[Validators.required, this.forbiddenPasswordValidator.bind(this)]),
      }),
      comment:  new FormControl(null)
    });
  }
  onSubmit(){
    console.log(this.loginForm)
  }
  get email(){
    return this.loginForm.get('userData.email') as FormControl;
  }
  get password(){
    return this.loginForm.get('userData.password') as FormControl;
  }
forbiddenPasswordValidator(control: AbstractControl):{ forbidden : boolean}|null{
 if(!this.forbiddenPassword.includes(control.value)) return null;
 return{
  forbidden: true
 }
}
forbiddenEmaildValidator(control: AbstractControl):Promise<ValidationErrors|null>|Observable<ValidationErrors|null>{
  return new Promise((resolve)=>{
    setTimeout(() => {
      if(!this.forbiddenEmail.includes(control.value)){
        resolve(null);
      }
      resolve({forbidden:true})
    }, 2000);
  });
}

}

