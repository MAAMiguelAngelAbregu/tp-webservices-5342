import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { __param } from 'tslib';

@Injectable({
  providedIn: 'root',
})
export class Currency {

  constructor( private http: HttpClient) { }
  
  getCurrency() :Observable<any>{
  let httpOptions = {
    headers: new HttpHeaders({
      'apikey': 'LnLw1AOTtFAVufknLzpkxobE9e6Sgj87',
     })
  };
  return this.http.get('https://api.apilayer.com/currency_data/list', httpOptions)  
}

  getConvertCurrency(from: string, to: string, amount: number) :Observable<any>{
    let httpOptions = {
      headers: new HttpHeaders({
        'apikey': 'LnLw1AOTtFAVufknLzpkxobE9e6Sgj87',
       }),

      params: new HttpParams()
       .set('to', to)
       .set('from', from)
       .set('amount', amount.toString())
    };
    return this.http.get('https://api.apilayer.com/currency_data/convert', httpOptions)  
  } 
}


