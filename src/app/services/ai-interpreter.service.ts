import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiInterpreterService {

  private apiUrl = "http://localhost:8080/api/interpreter";

  constructor(private http: HttpClient) { }

  translate(request: any): Observable<any> {

    return this.http.post<any>(
      this.apiUrl + "/translate",
      request
    );

  }
}
