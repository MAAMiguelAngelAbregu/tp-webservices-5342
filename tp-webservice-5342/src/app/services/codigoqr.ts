import { HttpClient , HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Codigoqr {

  constructor( private http: HttpClient){ }

  getCodigoqr( texto: string): Observable<any>{
    let httpOptions = {
      headers: new HttpHeaders({
        'x-rapidapi-key': '0de797b87fmsha93a0e8029edd16p1f4608jsnfe4e65c1b5ff',
        'x-rapidapi-host':'qr-code-generator20.p.rapidapi.com',
        'Content-Type': 'application/json'
      }),
      responseType: 'text' as 'json'
    };
    return this.http.get(`https://qr-code-generator20.p.rapidapi.com/generatebasicbase64?data=${encodeURIComponent(texto)}&size=500`, httpOptions);
  }
}