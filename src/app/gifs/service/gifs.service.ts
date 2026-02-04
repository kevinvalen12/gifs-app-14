import { Gifs } from './../interfaces/gifs.interfaces';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import type { RootObject } from '../interfaces/giphy.interface';
import { GifsMapper } from '../mapper/gif.mapper';

@Injectable({
  providedIn: 'root'
})
export class GifsService {
  private _historialGifs: string[] = [];

  public gifsList: Gifs[] = [];
  
  constructor(private http: HttpClient) {
    if(localStorage.getItem(environment.sidebarKey)) {
      this._historialGifs = JSON.parse(localStorage.getItem(environment.sidebarKey)!);
    }

    const gifsStore =  localStorage.getItem(environment.gifsKey)
    this.gifsList  = gifsStore ? JSON.parse(gifsStore) : [];
  }

  get histrial() {
    return [...this._historialGifs];
  }  

  postGifs(query: string): void {
    query = query.trim().toLocaleLowerCase();

    if(!this._historialGifs.includes(query) ){
      this._historialGifs = this._historialGifs.slice(0, 10);
      this._historialGifs.unshift(query);
      localStorage.setItem(environment.sidebarKey, JSON.stringify(this._historialGifs));
    }

    this.http.get<RootObject>(`${environment.apiUrl}/gifs/search`, {
      params: {
        api_key: environment.apiKey,
        limit: 24,
        q: query
      }
    })
      .subscribe((res)  => {
       const gifs = GifsMapper.mapGiphyItemTogifArry(res.data);
       this.gifsList = gifs;
       localStorage.setItem(environment.gifsKey, JSON.stringify(this.gifsList));
       
    }); 
  
  }

}
