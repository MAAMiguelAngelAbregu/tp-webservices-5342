import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Automovil {

  constructor(private http: HttpClient) { }

   getAutomoviles(): Observable<any> {

    let httpOptions = {
     headers : new HttpHeaders({
    'x-rapidapi-key': '0de797b87fmsha93a0e8029edd16p1f4608jsnfe4e65c1b5ff',
    'x-rapidapi-host': 'car-specs.p.rapidapi.com',
    'Content-Type': 'application/json'
   })
};
return this.http.get('https://car-specs.p.rapidapi.com/v2/cars/makes', httpOptions)
}

getModelos( idMarca: string): Observable<any> {
  let httpOptions = {
    headers: new HttpHeaders({
   'x-rapidapi-key': '0de797b87fmsha93a0e8029edd16p1f4608jsnfe4e65c1b5ff',
   'x-rapidapi-host': 'car-specs.p.rapidapi.com',
   'Content-Type': 'application/json'
  })
};
return this.http.get(`https://car-specs.p.rapidapi.com/v2/cars/makes/${idMarca}/models`, httpOptions);
}
}

