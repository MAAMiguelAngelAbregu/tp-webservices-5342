import { Component } from '@angular/core';
import { Codigoqr } from '../../services/codigoqr';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-punto-e',
  imports: [CommonModule, FormsModule],
  templateUrl: './punto-e.html',
  styleUrl: './punto-e.css',
})
export class PuntoE {

  texto: string = '';
  loading: boolean = false;
  codigoQr: string = '';
  errorMensaje: string = ''; // Manejo de error interno

  constructor(private Codigoqr: Codigoqr) {
    this.obtenerCodigoqr();
  }

  obtenerCodigoqr() {
    if (!this.texto.trim()) {
      this.errorMensaje = 'Por favor, escribe una dirección o texto válido.';
    }
    else {
      this.errorMensaje = ''; 
      this.loading = true;
      this.Codigoqr.getCodigoqr(this.texto).subscribe(
        (result: any) => {
          this.codigoQr = 'data:image/png;base64,' + result;
          this.loading = false;
          console.log("QR generado con éxito");
        },
        (error: any) => {
          console.error('Error al generar el QR:', error);
          this.loading = false;
        }
      );
    }
  }   
}