import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-one',
  imports: [ReactiveFormsModule],
  templateUrl: './form-one.html',
  styleUrl: './form-one.scss',
})
export class FormOne {

  // profileForm = new FormGroup({
  //   name: new FormControl("pibble"),
  //   surname: new FormControl("evil"),
  //   adress: new FormGroup({
  //     city: new FormControl('favela'),
  //     country: new FormControl('brazil')
  //   })
  // });

  fb = inject(FormBuilder);
  profileForm = this.fb.group({
    name: ['pibble', Validators.required],
    surname: ['evil', Validators.required],
    address: this.fb.group({
      city: ['favela'],
      country: ['brazil']
    }),
    aliases: this.fb.array([])
  });

submit(){
 console.log(  this.profileForm.value);
}

 getAliases(){
  return this.profileForm.get('aliases') as FormArray;
 }

  addAlias(){
    this.getAliases().push(this.fb.control(''));
  }

  removeAlias(index: number){
    this.getAliases().removeAt(index);
  }

}
