import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface OpdRecord {
  id: string;
  patientName: string;
  ageGender: string;
  doctorName: string;
  symptoms: string;
  vitals: string;
  status: 'Waiting' | 'In Consultation' | 'Discharged';
}

export interface IpdRecord {
  id: string;
  patientName: string;
  bedNo: string;
  ward: string;
  doctorName: string;
  admissionDate: string;
  condition: 'Stable' | 'Critical' | 'Under Observation';
}

export interface PharmacyItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  expiryDate: string;
}

export interface BillRecord {
  id: string;
  patientName: string;
  module: 'OPD' | 'IPD' | 'Pharmacy' | 'Lab' | 'Radiology';
  amount: number;
  status: 'Paid' | 'Unpaid';
  date: string;
}

export interface LabTest {
  id: string;
  patientName: string;
  testName: string;
  referredBy: string;
  status: 'Pending' | 'Completed';
  result?: string;
}

export interface RadiologyTest {
  id: string;
  patientName: string;
  testType: 'X-Ray' | 'MRI' | 'CT Scan' | 'Ultrasound';
  referredBy: string;
  status: 'Pending' | 'Completed';
  resultUrl?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Surgical' | 'Consumables' | 'Equipment' | 'Office';
  quantity: number;
  minRequired: number;
  supplier: string;
}

@Injectable({
  providedIn: 'root'
})
export class HmisModulesService {
  // OPD State
  private opdRecords = new BehaviorSubject<OpdRecord[]>([
    { id: 'OPD001', patientName: 'Alice Green', ageGender: '28/F', doctorName: 'Dr. Sarah Jenkins', symptoms: 'Mild fever & cough', vitals: 'BP: 120/80, Temp: 99.1 F', status: 'Waiting' },
    { id: 'OPD002', patientName: 'Bob Miller', ageGender: '45/M', doctorName: 'Dr. Alisha Patel', symptoms: 'Skin rash & itching', vitals: 'BP: 130/85, Temp: 98.6 F', status: 'In Consultation' },
    { id: 'OPD003', patientName: 'Charlie Brown', ageGender: '12/M', doctorName: 'Dr. Michael Chang', symptoms: 'Stomach ache', vitals: 'BP: 110/70, Temp: 98.4 F', status: 'Discharged' }
  ]);

  // IPD State
  private ipdRecords = new BehaviorSubject<IpdRecord[]>([
    { id: 'IPD001', patientName: 'David Warner', bedNo: 'Bed 102', ward: 'General Ward A', doctorName: 'Dr. Sarah Jenkins', admissionDate: '2023-10-20', condition: 'Stable' },
    { id: 'IPD002', patientName: 'Emma Watson', bedNo: 'ICU Bed 04', ward: 'Intensive Care Unit', doctorName: 'Dr. James Wilson', admissionDate: '2023-10-22', condition: 'Critical' },
    { id: 'IPD003', patientName: 'Frank Castle', bedNo: 'Bed 205', ward: 'Semi-Private Ward B', doctorName: 'Dr. Robert Carter', admissionDate: '2023-10-23', condition: 'Under Observation' }
  ]);

  // Pharmacy State
  private pharmacyItems = new BehaviorSubject<PharmacyItem[]>([
    { id: 'PH001', name: 'Paracetamol 500mg', category: 'Analgesics', stock: 1200, price: 1.5, expiryDate: '2025-08-12' },
    { id: 'PH002', name: 'Amoxicillin 250mg', category: 'Antibiotics', stock: 450, price: 8.0, expiryDate: '2024-12-30' },
    { id: 'PH003', name: 'Cetirizine 10mg', category: 'Antihistamines', stock: 800, price: 2.2, expiryDate: '2025-05-15' },
    { id: 'PH004', name: 'Ibuprofen 400mg', category: 'NSAIDs', stock: 150, price: 3.0, expiryDate: '2024-11-18' }
  ]);

  // Billing State
  private billRecords = new BehaviorSubject<BillRecord[]>([
    { id: 'TXN001', patientName: 'Alice Green', module: 'OPD', amount: 150, status: 'Paid', date: '2023-10-24' },
    { id: 'TXN002', patientName: 'David Warner', module: 'IPD', amount: 1250, status: 'Unpaid', date: '2023-10-24' },
    { id: 'TXN003', patientName: 'Bob Miller', module: 'Pharmacy', amount: 45.5, status: 'Paid', date: '2023-10-23' }
  ]);

  // Laboratory State
  private labTests = new BehaviorSubject<LabTest[]>([
    { id: 'LAB001', patientName: 'Alice Green', testName: 'Complete Blood Count (CBC)', referredBy: 'Dr. Sarah Jenkins', status: 'Pending' },
    { id: 'LAB002', patientName: 'Bob Miller', testName: 'Lipid Profile', referredBy: 'Dr. Alisha Patel', status: 'Completed', result: 'Cholesterol: 195 mg/dL (Normal)' }
  ]);

  // Radiology State
  private radiologyTests = new BehaviorSubject<RadiologyTest[]>([
    { id: 'RAD001', patientName: 'David Warner', testType: 'X-Ray', referredBy: 'Dr. Sarah Jenkins', status: 'Completed', resultUrl: 'Normal lung expansion, no active infiltrates.' },
    { id: 'RAD002', patientName: 'Frank Castle', testType: 'MRI', referredBy: 'Dr. James Wilson', status: 'Pending' }
  ]);

  // Inventory State
  private inventoryItems = new BehaviorSubject<InventoryItem[]>([
    { id: 'INV001', name: 'Disposable Syringes 5ml', category: 'Consumables', quantity: 2500, minRequired: 500, supplier: 'MedLife Supplies' },
    { id: 'INV002', name: 'Surgical Gloves (Sterile)', category: 'Consumables', quantity: 120, minRequired: 300, supplier: 'SafeHand Corp' },
    { id: 'INV003', name: 'Digital Thermometer', category: 'Equipment', quantity: 45, minRequired: 10, supplier: 'TechMed Solutions' }
  ]);

  constructor() {}

  // Getters
  getOpdRecords(): Observable<OpdRecord[]> { return this.opdRecords.asObservable(); }
  getIpdRecords(): Observable<IpdRecord[]> { return this.ipdRecords.asObservable(); }
  getPharmacyItems(): Observable<PharmacyItem[]> { return this.pharmacyItems.asObservable(); }
  getBillRecords(): Observable<BillRecord[]> { return this.billRecords.asObservable(); }
  getLabTests(): Observable<LabTest[]> { return this.labTests.asObservable(); }
  getRadiologyTests(): Observable<RadiologyTest[]> { return this.radiologyTests.asObservable(); }
  getInventoryItems(): Observable<InventoryItem[]> { return this.inventoryItems.asObservable(); }

  // Actions
  addOpdRecord(record: Omit<OpdRecord, 'id'>) {
    const current = this.opdRecords.getValue();
    const newRec = { ...record, id: 'OPD' + String(current.length + 1).padStart(3, '0') };
    this.opdRecords.next([...current, newRec]);
  }

  addIpdRecord(record: Omit<IpdRecord, 'id'>) {
    const current = this.ipdRecords.getValue();
    const newRec = { ...record, id: 'IPD' + String(current.length + 1).padStart(3, '0') };
    this.ipdRecords.next([...current, newRec]);
  }

  updatePharmacyStock(id: string, newStock: number) {
    const current = this.pharmacyItems.getValue();
    const updated = current.map(item => item.id === id ? { ...item, stock: newStock } : item);
    this.pharmacyItems.next(updated);
  }

  addBillRecord(bill: Omit<BillRecord, 'id' | 'date'>) {
    const current = this.billRecords.getValue();
    const newBill = { ...bill, id: 'TXN' + String(current.length + 1).padStart(3, '0'), date: new Date().toISOString().split('T')[0] };
    this.billRecords.next([...current, newBill]);
  }

  updateLabStatus(id: string, status: 'Pending' | 'Completed', result?: string) {
    const current = this.labTests.getValue();
    const updated = current.map(test => test.id === id ? { ...test, status, result } : test);
    this.labTests.next(updated);
  }

  updateRadiologyStatus(id: string, status: 'Pending' | 'Completed', resultUrl?: string) {
    const current = this.radiologyTests.getValue();
    const updated = current.map(test => test.id === id ? { ...test, status, resultUrl } : test);
    this.radiologyTests.next(updated);
  }

  updateInventoryQuantity(id: string, qty: number) {
    const current = this.inventoryItems.getValue();
    const updated = current.map(item => item.id === id ? { ...item, quantity: qty } : item);
    this.inventoryItems.next(updated);
  }
}
