import { NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone:true,
  imports: [FormsModule, NgIf,ReactiveFormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.scss'
})
export class FormularioComponent implements OnInit {
   ngOnInit(): void {
    this.Form();
   }
   formulario?:FormGroup

   constructor( private Formu:FormBuilder){}

  

Form():void{
  this.formulario=this.Formu.group({
    nombre: [''],
    email:[''],
    telefeno:[''],
    observaciones:['']
  });
}


}
