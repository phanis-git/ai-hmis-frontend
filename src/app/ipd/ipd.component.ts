import { Component, OnInit ,NgZone} from '@angular/core';
import { HmisModulesService, IpdRecord } from '../services/hmis-modules.service';
import { IpdPatientsService } from '../services/ipd-patients.service';
import { AiSpeechTextService } from '../services/ai-speech-text.service';

@Component({
  selector: 'app-ipd',
  templateUrl: './ipd.component.html',
  styleUrls: ['./ipd.component.scss']
})
export class IpdComponent implements OnInit {
  records: any[] = [];
  newRecord:any = { ipdPatientNm: '', bedNo: '', ward: '', doctorNm: '', admissionDt: '', condition: 'Stable' as const };
  isEdit = false;
  patientSearch: string = '';
  admissionDateSearch: string = '';
  webkitSpeechRecognition: any;
  transcript = '';

  isListening = false;

  recognition: any;

  selectedPatientId!: number;
  constructor(private hmisService: HmisModulesService, private ipdPatientsService: IpdPatientsService,private zone: NgZone,
    private aiSpeechTextService: AiSpeechTextService
  ) {}

  ngOnInit() {
    this.loadPatients();
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported in this browser.');
      return;
    }
    this.recognition = new SpeechRecognition();
    this.recognition.lang = 'en-US';
    this.recognition.interimResults = true;
    this.recognition.continuous = true;

    // working 

    // this.recognition.onresult = (event: any) => {
    //   this.zone.run(() => {
    //     for (let i = event.resultIndex; i < event.results.length; i++) {
    //       if (event.results[i].isFinal) {
    //         const text = event.results[i][0].transcript;
    //         console.log(text);
    //         this.transcript += text + ' ';
    //       }
    //     }
    //   });
    // };

    // this.recognition.onresult = (event: any) => {
    //   this.zone.run(() => {
    //     for (let i = event.resultIndex; i < event.results.length; i++) {
    //       if (event.results[i].isFinal) {
    //           const text = event.results[i][0].transcript.trim();
    //         this.transcript += text + ' ';
    //         console.clear(); // optional
    //         console.log(this.transcript.trim());
    //       }
    //     }
    //   });
    // };

    this.recognition.onresult = (event: any) => {
      this.zone.run(() => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            this.transcript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }
        console.clear();
        console.log((this.transcript + interimTranscript).trim());
      });
    };
  }

  startListening() {
    if (!this.recognition) {
      return;
    }
    if (this.isListening) {
      return;
    }
    this.isListening = true;
    try {
      this.recognition.start();
    } catch (err) {
      console.log(err);
    }
  }

  stopListening() {
    if (!this.recognition) {
      return;
    }
    this.recognition.stop();
    this.isListening = false;
  }
  clearText() {
    this.transcript = '';
  }

  fillFormUsingAI() {
    if (!this.transcript.trim()) {
      alert("Please speak something first.");
      return;
    }
    this.aiSpeechTextService.extractPatientData(this.transcript)
      .subscribe({
        next: (response) => {
          console.log(response);
          this.newRecord.ipdPatientNm = response.ipdPatientNm;
          this.newRecord.ward = response.ward;
          this.newRecord.bedNo = response.bedNo;
          this.newRecord.doctorNm = response.doctorNm;
          this.newRecord.condition = response.condition;
          this.newRecord.admissionDt = response.admissionDt;
        },
        error: (err) => {
          console.log(err);
        }
      });
  }
 
  loadPatients(){
    this.ipdPatientsService.getIpdPatients().subscribe((data)=>{
      console.log(data);
      this.records=[];
      this.records = data
    });
  }
  addRecord() {
    if (this.isEdit) {
      this.ipdPatientsService.updateIpdPatient(
        this.selectedPatientId,
        this.newRecord as any
      ).subscribe({
        next: () => {
          alert("Patient Updated Successfully");
          this.loadPatients();
          this.resetForm();
        },
        error: err => console.log(err)
      });
    }
    else {
      this.ipdPatientsService.saveIpdPatient(
        this.newRecord as any
      ).subscribe({
        next: () => {
          alert("Patient Admitted Successfully");
          this.loadPatients();
          this.resetForm();
        },
        error: err => console.log(err)
      });
    }
  }

  editPatient(patient: any) {

    this.isEdit = true;
  
    this.selectedPatientId = patient.ipdPatientId;
  
    this.newRecord = {
  
      ipdPatientNm: patient.ipdPatientNm,
  
      bedNo: patient.bedNo,
  
      ward: patient.ward,
  
      doctorNm: patient.doctorNm,
  
      admissionDt: patient.admissionDt,
  
      condition: patient.condition
  
    };
  }
  deletePatient(id: number) {
    if (!confirm("Delete this patient?")) {
      return;
    }
    this.ipdPatientsService.deleteIpdPatient(id).subscribe({
      next: () => {
        alert("Deleted Successfully");
        this.loadPatients();
      },
      error: err => console.log(err)
    });
  }
  resetForm() {
    this.isEdit = false;
    this.selectedPatientId = 0;
    this.newRecord = {
      ipdPatientNm: '',
      bedNo: null,
      ward: '',
      doctorNm: '',
      admissionDt: '',
      condition: 'Stable'
    };
  
  }
  filteredRecords() {
    return this.records.filter(r => {
  
      const patientMatch =
        !this.patientSearch ||
        r.ipdPatientNm.toLowerCase().includes(this.patientSearch.toLowerCase());
  
      const dateMatch =
        !this.admissionDateSearch ||
        r.admissionDt === this.admissionDateSearch;
  
      return patientMatch && dateMatch;
    });
  }



  // ai-speech-text service

}
