import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AppointmentService, Patient, Doctor, Appointment } from '../services/appointment.service';
import { DoctorService } from '../services/doctors.service';

@Component({
  selector: 'app-appointment-booking',
  templateUrl: './appointment-booking.component.html',
  styleUrls: ['./appointment-booking.component.scss']
})
export class AppointmentBookingComponent implements OnInit {
  step = 1; // 1: Patient, 2: Department, 3: Doctor, 4: Date & Time, 5: Confirmation & Payment
  selectedAppointmentId:number=0;
  // Step 1: Patient Selection / Registration
  patientMode: 'search' | 'register' = 'search';
  searchQuery = '';
  filteredPatients: Patient[] = [];
  selectedPatient: Patient | null = null;
  doctorList:any
  // New Patient Form
  newPatient = {
    fullNm: '',
    phoneNo: '',
    email: '',
    dob: '',
    gender: 'Male',
    departmentNm:'',
    doctorNm:'',
    appointmentDate:'',
    appointmentTime:'',
    status:'',
    paymentMode:''
  };

  // Step 2: Department Selection
  departments: string[] = [];
  selectedDepartment = '';

  // Step 3: Doctor Selection
  doctors:any = [];
  filteredDoctors: Doctor[] = [];
  selectedDoctor: Doctor | null = null;

  // Step 4: Date & Time Selection
  appointmentDate = '';
  gender: '';
  availableSlots: string[] = [];
  // availableSlots: {
  //       'Monday': ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '02:30 PM', '03:00 PM'],
  //       'Wednesday': ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '02:30 PM', '03:00 PM'],
  //       'Friday': ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM']
  //     }
  selectedTimeSlot = '';

  // Step 5: Payment & Confirmation
  paymentRequired = true;
  paymentAmount = 150; // Default consultation fee
  paymentMode = 'Cash';
  appointments: Appointment[] = [];

  constructor(
    private appointmentService: AppointmentService,
    private router: Router,private doctorService: DoctorService
  ) {}

  ngOnInit() {
    this.doctorService.getDoctors().subscribe(doctors => {
      this.doctorList = doctors
      this.departments = Array.from(
        new Set(doctors.map(d => d.departmentNm))
      );
      this.doctors = Array.from(
        new Set(doctors.map(dd=>dd.doctorNm))
      )

    });
    this.loadAppointments();
  }
  loadAppointments() {
    this.appointmentService.getAppointments()
    .subscribe({
      next: (data) => {
        this.appointments = data;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }  
  // loadDoctors() {
  //   this.doctorService.getDoctors().subscribe({
  //     next: (res) => {
  //       this.doctorList = res;
  //     },
  //     error: err => {
  //       console.log(err);
  //     }
  //   });

  // }
  // Step 1 Methods
  searchPatients() {
    const query = this.searchQuery.toLowerCase().trim();
    if (!query) {
      this.filteredPatients = [];
      return;
    }
    this.filteredPatients = this.appointmentService.getPatients().filter(p =>
      p.fullNm.toLowerCase().includes(query) || p.phoneNo.includes(query)
    );
  }

  selectPatient(patient: Patient) {
    this.selectedPatient = patient;
    this.nextStep();
  }

  registerAndSelectPatient() {
    if (!this.newPatient.fullNm || !this.newPatient.phoneNo) {
      alert('Please fill in the required fields (Name and Phone).');
      return;
    }
    const created = this.appointmentService.addPatient(this.newPatient);
    this.selectedPatient = created;
    this.nextStep();
  }

  // Step 2 Methods
  selectDepartment(dept: string) {
    this.selectedDepartment = dept;
    this.filteredDoctors = this.doctorList.filter(d => d.departmentNm === dept);
    this.selectedDoctor = null; // Reset doctor selection if department changes
    this.nextStep();
  }

  // Step 3 Methods
  selectDoctor(doctor: Doctor) {
    this.selectedDoctor = doctor;
    this.appointmentDate = ''; // Reset date/time
    this.selectedTimeSlot = '';
    // this.availableSlots = [];
    this.nextStep();
  }

  // Step 4 Methods
  // onDateChange() {
  //   if (!this.appointmentDate || !this.selectedDoctor) return;

  //   const dateObj = new Date(this.appointmentDate);
  //   const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  //   const dayName = days[dateObj.getDay()];

  //   // Check doctor availability for this day
  //   const slots = this.selectedDoctor.availability[dayName];
  //   if (slots && slots.length > 0) {
  //     // Filter out slots that are already booked for this doctor on this date

  //     const bookedSlots = this.appointmentService.getAppointmentsValue()
  //       .filter(app => app.doctorId === this.selectedDoctor!.id && app.date === this.appointmentDate && app.status !== 'Cancelled')
  //       .map(app => app.timeSlot);

  //     this.availableSlots = slots.filter(slot => !bookedSlots.includes(slot));
  //   } else {
  //     this.availableSlots = [];
  //   }
  // }

//   onDateChange() {
//   if (!this.appointmentDate || !this.selectedDoctor) {
//     return;
//   }
//   const allSlots = [
//     '09:00 AM',
//     '09:30 AM',
//     '10:00 AM',
//     '10:30 AM',
//     '11:00 AM',
//     '02:00 PM',
//     '02:30 PM',
//     '03:00 PM'
//   ];

//   const bookedSlots = this.appointments
//     .filter(app =>
//       app.doctorNm === this.selectedDoctor!.doctorNm &&
//       app.appointmentDate === this.appointmentDate &&
//       app.status !== 'Cancelled'
//     )
//     .map(app => app.appointmentTime);

//   this.availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));
// }

onDateChange() {

  if (!this.appointmentDate || !this.selectedDoctor) {
    this.availableSlots = [];
    return;
  }

  const allSlots = [
    '09:00 AM',
    '09:30 AM',
    '10:00 AM',
    '10:30 AM',
    '11:00 AM',
    '02:00 PM',
    '02:30 PM',
    '03:00 PM'
  ];

  const bookedSlots = this.appointments
    .filter(app =>
      app.doctorNm === this.selectedDoctor!.doctorNm &&
      app.appointmentDate === this.appointmentDate &&
      app.status !== 'Cancelled'
    )
    .map(app => app.appointmentTime);

  this.availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));
}

  selectTimeSlot(slot: string) {
    this.selectedTimeSlot = slot;
  }

  // Navigation
  nextStep() {
    if (this.step < 5) {
      this.step++;
    }
  }

  prevStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  confirmAppointment() {

    if (!this.selectedPatient) {
      alert("Patient not selected");
      return;
    }
  
    const appointment: Appointment = {
  
      fullNm: this.selectedPatient.fullNm,
      phoneNo: this.selectedPatient.phoneNo,
      email: this.selectedPatient.email,
      dob: this.selectedPatient.dob,
      gender: this.selectedPatient.gender,
  
      departmentNm: this.selectedDepartment,
      doctorNm: this.selectedDoctor ? this.selectedDoctor.doctorNm : "",
  
      appointmentDate: this.appointmentDate,
      appointmentTime: this.selectedTimeSlot,
  
      status: "Pending",
      paymentMode: this.paymentMode
    };
  
    this.appointmentService.saveAppointment(appointment)
    .subscribe({
  
      next: (res) => {
  
        console.log(res);
  
        alert("Appointment Booked Successfully");
  
        this.router.navigate(['/appointments']);
  
      },
  
      error: (err) => {
  
        console.log(err);
  
        alert("Unable to book appointment.");
  
      }
  
    });
  
  }

  deleteAppointment(id:number){

    if(confirm("Delete Appointment?")){
    
    this.appointmentService.deleteAppointment(id)
    .subscribe({
    
    next:()=>{
    
    alert("Deleted Successfully");
    
    this.loadAppointments();
    
    },
    
    error:(err)=>{
    
    console.log(err);
    
    }
    
    });
    
    }
    
    }
    editAppointment(app:Appointment){
      this.selectedAppointmentId=app.id!;
      this.newPatient.fullNm=app.fullNm;
      this.newPatient.phoneNo=app.phoneNo;
      this.newPatient.email=app.email;
      this.newPatient.dob=app.dob;
      this.newPatient.gender=app.gender;
      
      this.selectedDepartment=app.departmentNm;
      
      this.appointmentDate=app.appointmentDate;
      
      this.selectedTimeSlot=app.appointmentTime;
      
      this.paymentMode=app.paymentMode;
      
      }
      updateAppointment(){

        const appointment:Appointment={
        
        fullNm:this.newPatient.fullNm,
        phoneNo:this.newPatient.phoneNo,
        email:this.newPatient.email,
        dob:this.newPatient.dob,
        gender:this.newPatient.gender,
        
        departmentNm:this.selectedDepartment,
        doctorNm:this.selectedDoctor ? this.selectedDoctor.doctorNm : "",
        
        appointmentDate:this.appointmentDate,
        appointmentTime:this.selectedTimeSlot,
        
        status:"Pending",
        paymentMode:this.paymentMode
        
        };
        
        this.appointmentService
        .updateAppointment(this.selectedAppointmentId,appointment)
        .subscribe({
        next:()=>{
        alert("Updated Successfully");
        this.loadAppointments();
        },
        error:(err)=>{
        console.log(err);
        }
        });
        }
}
