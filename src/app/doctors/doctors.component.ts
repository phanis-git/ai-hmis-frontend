import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { DoctorService } from '../services/doctors.service';
@Component({
  selector: 'app-doctors',
  templateUrl: './doctors.component.html',
  styleUrls: ['./doctors.component.scss']
})
export class DoctorsComponent implements OnInit {
  isEdit = false;

  selectedId!: number;
  selectedDoctorId!: number;

  departmentList = [

    'General Physician',
    'Cardiologist',
    'Orthopedic',
    'Neurologist',
    'Dermatologist',
    'ENT Specialist',
    'Pediatrician',
    'Gynecologist'

  ];
  doctorList: any[] = [];
  doctorForm = this.fb.group({

    doctorNm: ['', Validators.required],

    departmentNm: ['', Validators.required]

  });

  constructor(private fb: FormBuilder, private doctorService: DoctorService) {}

  ngOnInit() {
    this.loadDoctors();
  }
  loadDoctors() {

    this.doctorService.getDoctors().subscribe({

      next: (res) => {

        this.doctorList = res;

      },

      error: err => {

        console.log(err);

      }

    });

  }


  saveDoctor() {

    if (this.doctorForm.invalid) {
      return;
    }
  
    if (this.isEdit) {
  
      this.doctorService.updateDoctor(
        this.selectedDoctorId,
        this.doctorForm.value as any
      ).subscribe({
  
        next: () => {
  
          alert("Doctor Updated Successfully");
  
          this.loadDoctors();
  
          this.resetForm();
  
        },
  
        error: err => console.log(err)
  
      });
  
    } else {
  
      this.doctorService.saveDoctor(
        this.doctorForm.value as any
      ).subscribe({
  
        next: () => {
  
          alert("Doctor Saved Successfully");
  
          this.loadDoctors();
  
          this.resetForm();
  
        },
  
        error: err => console.log(err)
  
      });
  
    }
  
  }

  editDoctor(doctor: any) {

    this.isEdit = true;
  
    this.selectedDoctorId = doctor.doctorId;
  
    this.doctorForm.patchValue({
  
      doctorNm: doctor.doctorNm,
  
      departmentNm: doctor.departmentNm
  
    });
  
  }


  deleteDoctor(id: number) {

    if (!confirm('Are you sure you want to delete this doctor?')) {
      return;
    }
  
    this.doctorService.deleteDoctor(id).subscribe({
  
      next: () => {
  
        alert("Doctor Deleted Successfully");
  
        this.loadDoctors();
  
      },
      
      error: err => console.log(err)
      
  
    });
    this.loadDoctors();
  }
  resetForm() {

    this.isEdit = false;
  
    this.selectedDoctorId = 0;
  
    this.doctorForm.reset();
  
  }
}
