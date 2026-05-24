import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Audio {

  constructor(private http: HttpClient) {}

  postAudio(text: string): Observable<Blob> {

    const body = {
      model: 'tts-1',
      input: text,
      instructions: 'Speak in a lively and optimistic tone.',
      voice: 'alloy'
    };

    const headers = new HttpHeaders({
      'x-rapidapi-key': '0de797b87fmsha93a0e8029edd16p1f4608jsnfe4e65c1b5ff',
      'x-rapidapi-host': 'open-ai-text-to-speech1.p.rapidapi.com',
      'Content-Type': 'application/json'
    });

    return this.http.post(
      'https://open-ai-text-to-speech1.p.rapidapi.com/',
      body,
      { headers, responseType: 'blob' as const }
    );
  }
}