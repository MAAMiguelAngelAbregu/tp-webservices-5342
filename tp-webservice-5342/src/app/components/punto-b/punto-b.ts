import { Component } from '@angular/core';
import { Automovil } from '../../services/automovil';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-punto-b',
  imports: [ CommonModule],
  templateUrl: './punto-b.html',
  styleUrl: './punto-b.css',
})
export class PuntoB {

  listaMarcas: any[] = [];
  listaModelos: any[] = [];
  marcaSeleccionada: string = '';
  cargandoModelos: boolean = false;

  constructor(private Automovil : Automovil ){
    this.obtenerMarcas();
  }

  obtenerModelos(idMarca: string, nombreMarca: string){
    this.marcaSeleccionada = nombreMarca;
    this.listaModelos = [];
    this.cargandoModelos = true;  

    this.Automovil.getModelos(idMarca).subscribe(
      (result: any) => {
        // SI LA API DEVUELVE UN OBJETO: Cambia 'result' por 'result.data' o 'result.results' según tu console.log
        // Por ejemplo, si el JSON tiene los modelos dentro de una propiedad:
        this.listaModelos = result.results || result.data || result; 
        
        this.cargandoModelos = false;
        console.log(result);
      },
      (error: any) => {
        this.cargandoModelos = false;
        console.log(error);
      }
    );
  }

  obtenerMarcas(){
    this.Automovil.getAutomoviles().subscribe(
      (result: any) => {
        // Hacemos la misma validación preventiva para el listado principal de marcas
        this.listaMarcas = result.results || result.data || result;
        console.log(result);
      },
      (error: any) => {
        console.log(error);
      }
    );
  }
}