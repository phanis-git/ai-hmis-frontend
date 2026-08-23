import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment.prod';
export interface Patient {
  id: string;
  fullNm: string;
  phoneNo: string;
  email: string;
  dob: string;
  gender: string;
}

export interface Doctor {
  doctorId: number;
  doctorNm: string;
  departmentNm: string;

}

export interface Appointment {
  id?:any
  fullNm: string;
  phoneNo: string;
  departmentNm: string;
  gender: string;
  doctorNm: string;
  email:any
  dob:any
  appointmentTime: string;
  status: 'Pending' | 'Upcoming' | 'Completed' | 'Cancelled' | 'No Show';
  // paymentMode: 'Unpaid' | 'Paid' | 'Refunded';
  paymentMode:any
  visitNotes?: string;
  appointmentDate: any
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  // private apiUrl = 'http://localhost:8080/appointment';
  private apiUrl = `${environment.apiUrl}/api/appointment`   ///api/api/appointment
  // private doctorApiUrl = 'http://localhost:8080/doctors';
  private doctorApiUrl = `${environment.apiUrl}/api/doctors`   ///api/api/doctors

  private patients: Patient[] = [
    { id: 'P001', fullNm: 'John Doe', phoneNo: '555-0199', email: 'john.doe@example.com', dob: '1985-05-12', gender: 'Male' },
  ];

  private doctors: Doctor[] = [
    // {
    //   id: 'D001',
    //   name: 'Dr. Sarah Jenkins',
    //   department: 'Cardiology',
    //   specialty: 'Interventional Cardiology',
    //   availability: {
    //     'Monday': ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '02:30 PM', '03:00 PM'],
    //     'Wednesday': ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '02:30 PM', '03:00 PM'],
    //     'Friday': ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM']
    //   }
    // }
  ];

  // private appointments: BehaviorSubject<Appointment[]> = new BehaviorSubject<Appointment[]>([
  //   {
  //     fullNm: 'John Doe',
  //     phoneNo: '555-0199',
  //     departmentNm: 'Cardiology',
  //     doctorNm: 'Dr. Sarah Jenkins',
  //     dob: new Date().toISOString().split('T')[0],
  //     appointmentTime: '09:30 AM',
  //     appointmentDate: '',
  //     status:'Paid',
  //     paymentMode: 'Cash'
  //   }
  // ]);

  constructor(private http: HttpClient) {}
  doctorsData:any
 
  getPatients(): Patient[] {
    return this.patients;
  }
   getDoctors(): Observable<Doctor[]> {
      return this.http.get<Doctor[]>(this.doctorApiUrl);
    }


  addPatient(patient): Patient {
    const newPatient: Patient = {
      ...patient,
      id: 'P' + String(this.patients.length + 1).padStart(3, '0')
    };
    this.patients.push(newPatient);
    return newPatient;
  }

   // INSERT
   saveAppointment(data: Appointment): Observable<Appointment> {
    return this.http.post<Appointment>(this.apiUrl, data);
  }
    // FETCH ALL
    getAppointments(): Observable<Appointment[]> {
      return this.http.get<Appointment[]>(this.apiUrl);
    }


   // UPDATE
   updateAppointment(id: number, data: Appointment): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.apiUrl}/${id}`, data);
  }
    // DELETE
    deleteAppointment(id: number): Observable<any> {
      return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
