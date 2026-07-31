import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AppointmentDashboardComponent } from './appointment-dashboard/appointment-dashboard.component';
import { AppointmentBookingComponent } from './appointment-booking/appointment-booking.component';
import { AiAssistantComponent } from './ai-assistant/ai-assistant.component';
import { OpdComponent } from './opd/opd.component';
import { IpdComponent } from './ipd/ipd.component';
import { PharmacyComponent } from './pharmacy/pharmacy.component';
import { BillingComponent } from './billing/billing.component';
import { LaboratoryComponent } from './laboratory/laboratory.component';
import { RadiologyComponent } from './radiology/radiology.component';
import { InventoryComponent } from './inventory/inventory.component';
import { ReportsComponent } from './reports/reports.component';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { KeysPipe } from './pipes/keys.pipe';
import { HttpClientModule } from '@angular/common/http';
import { DoctorsComponent } from './doctors/doctors.component';
import { AiReceptionAssistantComponent } from './ai-reception-assistant/ai-reception-assistant.component';

@NgModule({
  declarations: [
    AppComponent,
    LandingPageComponent,
    AppointmentDashboardComponent,
    AppointmentBookingComponent,
    AiAssistantComponent,
    OpdComponent,
    IpdComponent,
    PharmacyComponent,
    BillingComponent,
    LaboratoryComponent,
    RadiologyComponent,
    InventoryComponent,
    ReportsComponent,
    KeysPipe,
    DoctorsComponent,
    AiReceptionAssistantComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
