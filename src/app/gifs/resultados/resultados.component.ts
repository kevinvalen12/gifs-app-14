import { Component, Input } from '@angular/core';
import { GifsService } from '../service/gifs.service';
import { Gifs } from '../interfaces/gifs.interfaces';

@Component({
  selector: 'app-resultados',
  templateUrl: './resultados.component.html'
})
export class ResultadosComponent  {

  get listGifs() {
    return this.gifsService.gifsList;
  }

  constructor(private gifsService: GifsService) {}
}
