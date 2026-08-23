import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class AiInterpreterService {

  // private apiUrl = "http://localhost:8080/api/interpreter";
  private apiUrl = `${environment.apiUrl}/api/interpreter`   ///api/api/interpreter

  constructor(private http: HttpClient) { }

  translate(request: any): Observable<any> {

    return this.http.post<any>(
      this.apiUrl + "/translate",
      request
    );

  }
}
