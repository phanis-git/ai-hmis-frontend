import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class IpdPatientsService {

  // private apiUrl = 'http://localhost:8080/ipdPatients';
   private apiUrl = `${environment.apiUrl}/api/ipdPatients`  
  
    constructor(private http: HttpClient) { }

      // GET
      getIpdPatients(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
      }
    
      // POST
      saveIpdPatient(data: any): Observable<any> {
        return this.http.post<any>(this.apiUrl, data);
      }
    
        // PUT
        updateIpdPatient(id: number, data: any): Observable<any> {
            return this.http.put<any>(`${this.apiUrl}/${id}`, data);
          }
        
          // DELETE
          deleteIpdPatient(id: number): Observable<any> {
            return this.http.delete(`${this.apiUrl}/${id}`);
          }
}
