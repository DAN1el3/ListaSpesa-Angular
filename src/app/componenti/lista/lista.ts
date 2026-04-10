import { Component } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule, NgForm} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import { NgModel } from '@angular/forms';
import { ListaSpesa } from '../../service/listaSpesa';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-lista',
  imports: [MatInputModule,FormsModule,MatFormFieldModule,MatButtonModule,MatCheckboxModule, MatIconModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {

  listaAlimenti:{alimento: string, spuntato: boolean}[] = []

  constructor(private listaSpesaService: ListaSpesa){}

  mod = false;

  onSubmit(form: NgForm){
    const alimento= form.value.alimento
    this.listaSpesaService.listaSpesa.push({alimento: alimento, spuntato: false});
    this.listaAlimenti = this.listaSpesaService.getItem();
    console.log(this.listaSpesaService.listaSpesa)
    form.resetForm()
  }

  selezionaTutti(e: any){
    for(const oggetto of this.listaAlimenti){
      oggetto.spuntato = e.checked
    }
  }

  attivaModifica(){
    this.mod = true
  }

  salvaModifica(){
    this.mod = false
  }

  deleteStringa(){
    for(const oggetto of this.listaAlimenti){
      if(oggetto.spuntato == true)
      oggetto.alimento = ''
    }
  }


}
