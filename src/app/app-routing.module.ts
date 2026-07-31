import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { AppointmentDashboardComponent } from './appointment-dashboard/appointment-dashboard.component';
import { AppointmentBookingComponent } from './appointment-booking/appointment-booking.component';
import { OpdComponent } from './opd/opd.component';
import { IpdComponent } from './ipd/ipd.component';
import { PharmacyComponent } from './pharmacy/pharmacy.component';
import { BillingComponent } from './billing/billing.component';
import { LaboratoryComponent } from './laboratory/laboratory.component';
import { RadiologyComponent } from './radiology/radiology.component';
import { InventoryComponent } from './inventory/inventory.component';
import { ReportsComponent } from './reports/reports.component';
import { AuthGuard } from './auth.guard';
import { DoctorsComponent } from './doctors/doctors.component';
import { AiReceptionAssistantComponent } from './ai-reception-assistant/ai-reception-assistant.component';

const routes: Routes = [
  { path: 'welcome', component: LandingPageComponent },
  { path: 'dashboard', component: AppointmentDashboardComponent, canActivate: [AuthGuard] },
  { path: 'book-appointment', component: AppointmentBookingComponent, canActivate: [AuthGuard] },
  { path: 'opd', component: OpdComponent, canActivate: [AuthGuard] },
  { path: 'ipd', component: IpdComponent, canActivate: [AuthGuard] },
  { path: 'pharmacy', component: PharmacyComponent, canActivate: [AuthGuard] },
  { path: 'billing', component: BillingComponent, canActivate: [AuthGuard] },
  { path: 'laboratory', component: LaboratoryComponent, canActivate: [AuthGuard] },
  { path: 'radiology', component: RadiologyComponent, canActivate: [AuthGuard] },
  { path: 'inventory', component: InventoryComponent, canActivate: [AuthGuard] },
  { path: 'reports', component: ReportsComponent, canActivate: [AuthGuard] },
  { path: 'doctors', component: DoctorsComponent, canActivate: [AuthGuard] },
  { path: 'ai-reception-assistant' , component:AiReceptionAssistantComponent, canActivate: [AuthGuard] },
  { path: '' , component:AiReceptionAssistantComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
