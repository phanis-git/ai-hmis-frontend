export interface Appointment {
  id?: number;
  fullNm: string;
  phoneNo: string;
  email: string;
  dob: string;
  gender: string;
  departmentNm: string;
  doctorNm: string;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
  paymentMode: any;
}

  export interface Doctor {
    doctorId: number;
    doctorNm: string;
    departmentNm: string;
  }


