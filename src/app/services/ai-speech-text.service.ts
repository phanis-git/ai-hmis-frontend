import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


export interface AiResponse {
  ipdPatientNm: string;
  ward: string;
  bedNo: string;
  doctorNm: string;
  condition: string;
  admissionDt:any;
}

@Injectable({
  providedIn: 'root'
})
export class AiSpeechTextService {

  private apiUrl = 'http://localhost:8080/api/ai-speech-to-text';

  constructor(private http: HttpClient) { }
  extractPatientData(text: string): Observable<AiResponse> {

    return this.http.post<AiResponse>(
      `${this.apiUrl}/extract-ipd`,
      {
        text: text
      }
    );

  }

}
