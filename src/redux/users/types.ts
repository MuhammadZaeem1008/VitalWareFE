export interface DoctorRegisterData {
  user: {
    username: string;
    first_name: string;
    email: string;
    password: string;
  };
  gender: string;
  city: string;
  specialization: string;
  license_number: string;
  phone_number: string;
}

export interface PatientRegisterData {
  user: {
    username: string;
    first_name: string;
    email: string;
    password: string;
  };
  gender: string;
  city: string;
  phone_number: number;
}

export interface UserState {
  loading: boolean;
  error: string | null;
  success: boolean;
  user?: any | null;
  token?: string | null;
  role?: string | null;
  doctorBio?: {
    about?: string;
    experience?: any[];
    education?: any[];
    fees?: any[];
  } | null;
}
