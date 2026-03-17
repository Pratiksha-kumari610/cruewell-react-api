export interface Doctor {
  DoctorID: number;
  DoctorName: string;
}

export interface Specialization {
  SpecializationCode: string;
  SpecializationName: string;
}

export interface DoctorSpecialization {
  DoctorID: number;
  SpecializationCode: string;
}

export interface Surgery {
  SurgeryID: number;
  DoctorID: number;
  SurgeryDate: string;
  StartTime: string;
  EndTime: string;
  SurgeryCategory: string;
}

export interface SurgeryWithDetails extends Surgery {
  DoctorName?: string;
  SpecializationName?: string;
}

export interface DoctorWithSpecialization extends Doctor {
  Specializations?: Specialization[];
}
