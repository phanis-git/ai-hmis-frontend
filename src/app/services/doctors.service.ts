import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Doctor } from '../models/doctor';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {

  // private apiUrl = 'http://localhost:8080/doctors';
   private apiUrl = `${environment.apiUrl}/api/doctors`  

  constructor(private http: HttpClient) { }

  // GET
  getDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(this.apiUrl);
  }

  // POST
  saveDoctor(data: Doctor): Observable<Doctor> {
    return this.http.post<Doctor>(this.apiUrl, data);
  }

    // PUT
    updateDoctor(id: number, data: Doctor): Observable<Doctor> {
        return this.http.put<Doctor>(`${this.apiUrl}/${id}`, data);
      }
    
      // DELETE
      deleteDoctor(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
      }

}