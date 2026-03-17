import { api } from './api';
import { Doctor, Specialization, Surgery } from '../types';

export class CureWellService {
  static async getAllDoctors(): Promise<Doctor[]> {
    return api.get<Doctor[]>('/doctors');
  }

  static async getDoctorById(id: number): Promise<Doctor> {
    return api.get<Doctor>(`/doctors/${id}`);
  }

  static async addDoctor(doctor: Omit<Doctor, 'DoctorID'>): Promise<Doctor> {
    return api.post<Doctor>('/doctors', doctor);
  }

  static async updateDoctor(id: number, doctor: Doctor): Promise<Doctor> {
    return api.put<Doctor>(`/doctors/${id}`, doctor);
  }

  static async deleteDoctor(id: number): Promise<void> {
    return api.delete<void>(`/doctors/${id}`);
  }

  static async getAllSpecializations(): Promise<Specialization[]> {
    return api.get<Specialization[]>('/specializations');
  }

  static async getSpecializationByCode(code: string): Promise<Specialization> {
    return api.get<Specialization>(`/specializations/${code}`);
  }

  static async getDoctorsBySpecialization(code: string): Promise<Doctor[]> {
    return api.get<Doctor[]>(`/specializations/${code}/doctors`);
  }

  static async getTodaysSurgeries(): Promise<Surgery[]> {
    return api.get<Surgery[]>('/surgeries/today');
  }

  static async getSurgeryById(id: number): Promise<Surgery> {
    return api.get<Surgery>(`/surgeries/${id}`);
  }

  static async updateSurgery(id: number, surgery: Surgery): Promise<Surgery> {
    return api.put<Surgery>(`/surgeries/${id}`, surgery);
  }

  static async updateDoctorDetails(id: number, doctorName: string): Promise<Doctor> {
    return api.put<Doctor>(`/doctors/${id}/details`, { DoctorName: doctorName });
  }
}
