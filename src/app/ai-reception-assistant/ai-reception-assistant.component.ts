
import { Component, OnInit } from '@angular/core';
import { AiInterpreterService } from '../services/ai-interpreter.service';

@Component({
  selector: 'app-ai-reception-assistant',
  templateUrl: './ai-reception-assistant.component.html',
  styleUrls: ['./ai-reception-assistant.component.scss']
})
export class AiReceptionAssistantComponent implements OnInit {
  patientLanguage = "Telugu";
  receptionRecognition: any;
  patientRecognition: any;
  receptionLanguage = "English";
  isReceptionListening = false;
  isPatientListening = false;

  isLoading = false;

  // receptionSpeech = "";
  receptionSpeech = '';
patientSpeech = '';

translatedForPatient = '';
translatedForReception = '';

conversationHistory: any[] = [];


  constructor(
    private interpreterService: AiInterpreterService
) { }

    ngOnInit() {
      // window.speechSynthesis.onvoiceschanged = () => {

      //   const voices = window.speechSynthesis.getVoices();
    
      //   console.log("Available voices:", voices);
    
      // };

      window.speechSynthesis.onvoiceschanged = () => {

        const voices = window.speechSynthesis.getVoices();
      
        voices.forEach((voice, index) => {
          console.log(index, voice.name, voice.lang);
        });
      
      };
      
      const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert('Speech Recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.');
        return;
      }
      
      this.receptionRecognition = new SpeechRecognition();
      this.patientRecognition = new SpeechRecognition();
      
      this.receptionRecognition.continuous = true;
      this.patientRecognition.continuous = true;
      
      this.receptionRecognition.interimResults = true;
      this.patientRecognition.interimResults = true;

      this.receptionRecognition.onend = () => {
        this.isReceptionListening = false;
      };
      
      
      this.patientRecognition.onend = () => {
        this.isPatientListening = false;
      };
      this.receptionRecognition.onerror = (event:any)=>{
        console.error("Reception Speech Error:",event);
        this.isReceptionListening=false;
      };
      
      
      this.patientRecognition.onerror = (event:any)=>{
        console.error("Patient Speech Error:",event);
        this.isPatientListening=false;
      };

    }


    currentTime(): string {
      return new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      });
    }

    addReceptionConversation() {

      this.conversationHistory.push({
        speaker: 'Receptionist',
        original: this.receptionSpeech,
        translated: this.translatedForPatient,
        time: this.currentTime()
      });
    
    }
    
    addPatientConversation() {
    
      this.conversationHistory.push({
        speaker: 'Patient',
        original: this.patientSpeech,
        translated: this.translatedForReception,
        time: this.currentTime()
      });
    
    }
    
    clearConversationHistory() {
      this.conversationHistory = [];
    }






    startReceptionSpeech() {
      this.isReceptionListening = true;
      this.receptionRecognition.lang = this.getLanguageCode(this.receptionLanguage);
    
      this.receptionSpeech = "";
    
      this.receptionRecognition.onresult = (event: any) => {
    
        let transcript = "";
    
        for (let i = event.resultIndex; i < event.results.length; i++) {
    
          transcript += event.results[i][0].transcript;
    
        }
    
        this.receptionSpeech = transcript;
    
      };
    
      this.receptionRecognition.start();
    
      // this.isReceptionListening = true;
    
    }

    stopReceptionSpeech(){

      if(this.receptionRecognition){
    
        this.receptionRecognition.stop();
    
      }
    
      this.isReceptionListening=false;
    
      this.translateReceptionSpeech();
    
    }

    startPatientSpeech() {

      this.patientRecognition.lang = this.getLanguageCode(this.patientLanguage);
    
      this.patientSpeech = "";
    
      this.patientRecognition.onresult = (event:any)=>{
    
        let transcript="";
    
        for(let i=event.resultIndex;i<event.results.length;i++){
    
          transcript += event.results[i][0].transcript;
    
        }
    
        this.patientSpeech = transcript;
    
      };
    
      this.patientRecognition.start();
    
      this.isPatientListening = true;
    
    }

    stopPatientSpeech(){

      if(this.patientRecognition){
    
        this.patientRecognition.stop();
    
      }
    
      this.isPatientListening=false;
    
      this.translatePatientSpeech();
    
    }

    speakPatient() {

      console.log("Speaking text:", this.translatedForPatient);
    
      const speech = new SpeechSynthesisUtterance();
    
      speech.text = this.translatedForPatient;
    
      speech.lang = this.getLanguageCode(this.patientLanguage);
    
      speech.rate = 1;
      speech.pitch = 1;
    
      window.speechSynthesis.speak(speech);
    
    }
    speakReception() {

      const speech = new SpeechSynthesisUtterance();
    
      speech.text = this.translatedForReception;
    
      speech.lang = this.getLanguageCode(this.receptionLanguage);
    
      speech.rate = 1;
    
      speech.pitch = 1;
    
      window.speechSynthesis.speak(speech);
    
    }

  translateReceptionSpeech() {

    const request = {
  
      text: this.receptionSpeech,
  
      sourceLanguage: this.receptionLanguage,
  
      targetLanguage: this.patientLanguage
  
    };
    this.isLoading = true;
    this.interpreterService
        .translate(request)
        .subscribe({
  
          next:(res:any)=>{
  
            this.translatedForPatient =
              res.translatedText;
              this.addReceptionConversation();
              this.isLoading = false;
          },
  
          error:(err)=>{
  
            console.error(err);
            this.isLoading = false;
          }
  
        });
  
  }

  translatePatientSpeech(){

    const request={
  
      text:this.patientSpeech,
  
      sourceLanguage:this.patientLanguage,
  
      targetLanguage:this.receptionLanguage
  
    };
    this.isLoading = true;
    this.interpreterService
        .translate(request)
        .subscribe({
  
          next:(res:any)=>{
  
            this.translatedForReception =
              res.translatedText;
              this.addPatientConversation();  
              this.isLoading = false;
          },
  
          error:(err)=>{
  
            console.error(err);
            this.isLoading = false;
          }
  
        });
  
  }

  getLanguageCode(language: string): string {

    switch(language){
  
      case 'English':
        return 'en-US';
  
      case 'Hindi':
        return 'hi-IN';
  
      case 'Telugu':
        return 'te-IN';
  
      case 'Tamil':
        return 'ta-IN';
  
      case 'Kannada':
        return 'kn-IN';
  
      default:
        return 'en-US';
  
    }
  
  }
}
