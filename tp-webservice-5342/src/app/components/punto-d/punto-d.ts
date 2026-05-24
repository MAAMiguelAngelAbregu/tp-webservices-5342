import { Component } from '@angular/core';
import { Audio } from '../../services/audio';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-punto-d',
  imports: [CommonModule, FormsModule],
  templateUrl: './punto-d.html',
  styleUrl: './punto-d.css',
})
export class PuntoD {
  text: string = '';
  audioUrl: string = '';
  loading: boolean = false;
  error: string = '';
  idioma: string = 'es';

  constructor(private audio: Audio) {}

  obtenerAudio() {
    if (this.text.trim() && !this.loading) {
      this.loading = true;
      this.error = '';

      this.audio.postAudio(this.text).subscribe({
        next: (blob: Blob) => {
          const audioBlob = new Blob([blob], { type: 'audio/mpeg' });
          this.audioUrl = URL.createObjectURL(audioBlob);
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error al obtener el audio';
          this.loading = false;
        }
      });
    }
  }
}