import { Component, OnInit } from '@angular/core';
import { AppointmentService, Appointment, Doctor } from '../services/appointment.service';
import { DoctorService } from '../services/doctors.service';

@Component({
  selector: 'app-appointment-dashboard',
  templateUrl: './appointment-dashboard.component.html',
  styleUrls: ['./appointment-dashboard.component.scss']
})
export class AppointmentDashboardComponent implements OnInit {
  appointments: Appointment[] = [];
  doctors: any = [];

  // Stats cards
  todayCount = 0;
  upcomingCount = 0;
  completedCount = 0;
  cancelledCount = 0;
  pendingCount = 0;
  noShowCount = 0;

  // Advanced stats
  deptStats: { name: string; count: number }[] = [];
  doctorStats: { name: string; count: number }[] = [];
  todayQueue: Appointment[] = [];
  avgWaitingTime = '18 mins'; // Mocked average waiting time

  constructor(private appointmentService: AppointmentService,private doctorService: DoctorService) {}

  ngOnInit() {

    this.appointmentService.getAppointments().subscribe(apps => {
      this.appointments = apps;
      this.calculateStats();
    });
  
    this.doctorService.getDoctors().subscribe(res=>{
      this.doctors = res;
    });
  
  }

  calculateStats() {
    const todayStr = new Date().toISOString().split('T')[0];

    // Reset counts
    this.todayCount = 0;
    this.upcomingCount = 0;
    this.completedCount = 0;
    this.cancelledCount = 0;
    this.pendingCount = 0;
    this.noShowCount = 0;

    const deptMap = new Map<string, number>();
    const docMap = new Map<string, number>();
    const queue: Appointment[] = [];

    this.appointments.forEach(app => {
      // Status counts
      if (app.status === 'Upcoming') this.upcomingCount++;
      else if (app.status === 'Completed') this.completedCount++;
      else if (app.status === 'Cancelled') this.cancelledCount++;
      else if (app.status === 'Pending') this.pendingCount++;
      else if (app.status === 'No Show') this.noShowCount++;

      if (app.appointmentDate === todayStr) {
        this.todayCount++;
        if (app.status === 'Pending' || app.status === 'Upcoming') {
          queue.push(app);
        }
      }

      // Department stats
      deptMap.set(app.departmentNm, (deptMap.get(app.departmentNm) || 0) + 1);

      // Doctor stats
      docMap.set(app.doctorNm, (docMap.get(app.doctorNm) || 0) + 1);
    });

    this.todayQueue = queue.sort((a,b)=>
      a.appointmentTime.localeCompare(b.appointmentTime)
  );

    this.deptStats = Array.from(deptMap.entries()).map(([name, count]) => ({ name, count }));
    this.doctorStats = Array.from(docMap.entries()).map(([name, count]) => ({ name, count }));
  }

  // updateStatus(id: string, status: Appointment['status']) {
  //   let notes = '';
  //   if (status === 'Completed') {
  //     notes = prompt('Enter visit notes (optional):') || '';
  //   }
  //   this.appointmentService.updateAppointmentStatus(id, status, notes);
  // }

  // updatePayment(id: string, paymentStatus: Appointment['paymentStatus']) {
  //   this.appointmentService.updatePaymentStatus(id, paymentStatus);
  // }
}
