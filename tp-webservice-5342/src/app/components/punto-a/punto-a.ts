import { Component } from '@angular/core';
import { Pelicula } from '../../services/pelicula';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-punto-a',
  imports: [CommonModule],
  templateUrl: './punto-a.html',
  styleUrl: './punto-a.css',
})
export class PuntoA {

  peliculas: any[] = [];

  constructor(private Pelicula: Pelicula) {
    this.obtenerPeliculas();
}

    obtenerPeliculas(){
    this.Pelicula.getPeliculas().subscribe(
      (result:any)=>{
        this.peliculas = result;
        console.log(result);
      }
      ,
      (error:any)=>{
        console.log(error);
      })
     }
   }

