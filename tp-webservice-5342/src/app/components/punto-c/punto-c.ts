import { Component } from '@angular/core';
import { Currency } from '../../services/currency';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-punto-c',
  imports: [FormsModule, CommonModule],
  templateUrl: './punto-c.html',
  styleUrl: './punto-c.css',
})
export class PuntoC {

  listaDivisas: any[] = [];
  
  cantidad: number = 1;
  monedaOrigen: string = 'USD';  
  monedaDestino: string = 'ARS'; 
  resultadoVisual: string = '$ 0.00';

  constructor(private currency: Currency) {
    this.obtenerDivisas();
  }

  obtenerDivisas() {
    this.currency.getCurrency().subscribe(
      (result: any) => {
        if (result && result.currencies) {
          this.listaDivisas = Object.keys(result.currencies).map(codigoKey => {
            return {
              codigo: codigoKey,
              nombre: result.currencies[codigoKey]
            };
          });
        }
      },
      (error: any) => {
        console.log(error);
      }
    );
  }

  convertir() {
    if (this.cantidad > 0) {
      this.currency.getConvertCurrency(this.monedaOrigen, this.monedaDestino, this.cantidad).subscribe(
        (result: any) => {
          if (result && result.success) {
            this.resultadoVisual = `${this.monedaDestino} ${result.result.toFixed(2)}`;
          }
        },
        (error: any) => {
          console.error('Error al convertir:', error);
          this.resultadoVisual = 'Error en la conversión';
        }
      );
    } else {
      this.resultadoVisual = 'ingrese un monto valido';
    }
  }
}