import { Gifs } from "../interfaces/gifs.interfaces";
import { Data } from "../interfaces/giphy.interface";

export class GifsMapper {

    // metodo actura las interfaces que se nesecitan
    static mapGiphyItemTogif(item: Data): Gifs {
        return{
            id: item.id,
            title: item.title,
            url:  item.images.original.url

        }
    }

    // metodo para guardar los datos de la peticion
    static mapGiphyItemTogifArry(item: Data[]): Gifs[] {
        return item.map(this.mapGiphyItemTogif);
    }
}