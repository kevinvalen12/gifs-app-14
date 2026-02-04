import { Component, Input, ViewChild } from '@angular/core';
import { GifsService } from '../service/gifs.service';

@Component({
  selector: 'app-gifs-page',
  templateUrl: './gifs-page.component.html'
})
export class GifsPageComponent {
  
  constructor(private _gifsService: GifsService) { }

  get listgifs() {
    return this._gifsService.gifsList;
  }


}
