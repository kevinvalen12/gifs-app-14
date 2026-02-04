import { Component, ElementRef, ViewChild } from '@angular/core';
import { GifsService } from '../service/gifs.service';

@Component({
  selector: 'app-busqueda',
  templateUrl: './busqueda.component.html'
})
export class BusquedaComponent {
  // toca espesificarle que es tipo input
  @ViewChild('txtBuscar') txtBuscar!:ElementRef<HTMLInputElement>;

  constructor(private gifsService: GifsService) {}

  buscar(): void  {
    const valor = this.txtBuscar.nativeElement.value;
    console.log(valor);
    // para solucionar este error No se puede asignar un argumento de tipo "string" al parámetro de tipo "Links".
    //  hay que expesificarle donde la el valor {link: valor}
    if(valor.trim().length === 0){
      return
    }

    this.gifsService.postGifs(valor);

    this.txtBuscar.nativeElement.value = '';
  }

}
