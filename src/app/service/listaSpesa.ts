import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ListaSpesa {

  listaSpesa: {alimento: string, spuntato: boolean}[] = [];

  getItem(){
    return this.listaSpesa;
  }


}
