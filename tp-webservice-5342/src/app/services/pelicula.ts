import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Pelicula {

  constructor(private http: HttpClient) { }

     getPeliculas() : Observable<any>{
       
      let httpOptions = {
        headers: new HttpHeaders({   
            'x-rapidapi-key': '7d0a072059msh186270750db6c6ap18dc7cjsn35af9a7e40b2',
            'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
            'Content-Type': 'application/json'
        })
     };
   return this.http.get('https://imdb-top-100-movies.p.rapidapi.com/', httpOptions)


  }
}

