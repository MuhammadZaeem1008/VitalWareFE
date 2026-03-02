import type { AppDispatch } from '../store';
import type { DoctorRegisterData } from './types';
import type { PatientRegisterData } from './types';
import type { RootState } from '../rootReducer';

export const REGISTER_DOCTOR_REQUEST = 'REGISTER_DOCTOR_REQUEST';
export const REGISTER_DOCTOR_SUCCESS = 'REGISTER_DOCTOR_SUCCESS';
export const REGISTER_DOCTOR_FAILURE = 'REGISTER_DOCTOR_FAILURE';
export const LOGIN_REQUEST = 'LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';
export const UPDATE_BIO_REQUEST = 'UPDATE_BIO_REQUEST';
export const UPDATE_BIO_SUCCESS = 'UPDATE_BIO_SUCCESS';
export const UPDATE_BIO_FAILURE = 'UPDATE_BIO_FAILURE';
export const REGISTER_PATIENT_REQUEST = 'REGISTER_PATIENT_REQUEST';
export const REGISTER_PATIENT_SUCCESS = 'REGISTER_PATIENT_SUCCESS';
export const REGISTER_PATIENT_FAILURE = 'REGISTER_PATIENT_FAILURE';



interface RegisterDoctorRequestAction {
  type: typeof REGISTER_DOCTOR_REQUEST;
}
interface RegisterDoctorSuccessAction {
  type: typeof REGISTER_DOCTOR_SUCCESS;
}
interface RegisterDoctorFailureAction {
  type: typeof REGISTER_DOCTOR_FAILURE;
  payload: string;
}

export type UserActionTypes =
  | RegisterDoctorRequestAction
  | RegisterDoctorSuccessAction
  | RegisterDoctorFailureAction;

interface LoginRequestAction {
  type: typeof LOGIN_REQUEST;
}
interface LoginSuccessAction {
  type: typeof LOGIN_SUCCESS;
  payload?: any;
}
interface LoginFailureAction {
  type: typeof LOGIN_FAILURE;
  payload: string;
}

export type LoginActionTypes = LoginRequestAction | LoginSuccessAction | LoginFailureAction;

interface RegisterPatientRequestAction {
  type: typeof REGISTER_PATIENT_REQUEST;
}
interface RegisterPatientSuccessAction {
  type: typeof REGISTER_PATIENT_SUCCESS;
}
interface RegisterPatientFailureAction {
  type: typeof REGISTER_PATIENT_FAILURE;
  payload: string;
}

export type PatientActionTypes =
  | RegisterPatientRequestAction
  | RegisterPatientSuccessAction
  | RegisterPatientFailureAction;

interface UpdateBioRequestAction {
  type: typeof UPDATE_BIO_REQUEST;
}
interface UpdateBioSuccessAction {
  type: typeof UPDATE_BIO_SUCCESS;
  payload: any;
}
interface UpdateBioFailureAction {
  type: typeof UPDATE_BIO_FAILURE;
  payload: string;
}

export type UpdateBioActionTypes = UpdateBioRequestAction | UpdateBioSuccessAction | UpdateBioFailureAction;

// extend AllUserActions union
export type AllUserActions = UserActionTypes | PatientActionTypes | LoginActionTypes | UpdateBioActionTypes;


export const registerDoctor =
  (data: DoctorRegisterData) =>
  async (dispatch: AppDispatch) => {
    dispatch({ type: REGISTER_DOCTOR_REQUEST });

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/accounts/register/doctor/',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(JSON.stringify(errorData));
      }

      dispatch({ type: REGISTER_DOCTOR_SUCCESS });
    } catch (error: any) {
      dispatch({
        type: REGISTER_DOCTOR_FAILURE,
        payload: error.message,
      });
    }
  };

export const registerPatient =
  (data: PatientRegisterData) =>
  async (dispatch: AppDispatch) => {
    dispatch({ type: REGISTER_PATIENT_REQUEST });

    try {
      const response = await fetch('http://127.0.0.1:8000/accounts/register/patient/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(JSON.stringify(errorData));
      }

      dispatch({ type: REGISTER_PATIENT_SUCCESS });
    } catch (error: any) {
      dispatch({ type: REGISTER_PATIENT_FAILURE, payload: error.message });
    }
  };

export const loginUser =
  (username: string, password: string) =>
  async (dispatch: AppDispatch) => {
    dispatch({ type: LOGIN_REQUEST });

    try {
      const response = await fetch('http://127.0.0.1:8000/accounts/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(JSON.stringify(data));
      }

      // persist auth data if present
      try {
        localStorage.setItem('auth', JSON.stringify(data));
      } catch {}

      dispatch({ type: LOGIN_SUCCESS, payload: data });
      return data;
    } catch (error: any) {
      dispatch({ type: LOGIN_FAILURE, payload: error.message });
      throw error;
    }
  };

export const updateDoctorBio =
  (bio: { about?: string; experience?: any[]; education?: any[]; fees?: any[] }) =>
  async (dispatch: AppDispatch, getState: () => RootState) => {
    dispatch({ type: UPDATE_BIO_REQUEST });
    try {
      // attach JWT access token if available
      let headers: Record<string, string> = { 'Content-Type': 'application/json' };
      try {
        const auth = JSON.parse(localStorage.getItem('auth') || 'null');
        const token = auth?.access || auth?.token;
        if (token) headers['Authorization'] = `Bearer ${token}`;
      } catch {}

      // determine user (try redux, then persisted auth, then token payload)
      const currentUser = getState().users.user || null;
      let userToSend: any = currentUser;
      if (!userToSend) {
        try {
          const auth = JSON.parse(localStorage.getItem('auth') || 'null');
          if (auth?.user) userToSend = auth.user;
          else if (auth?.username) userToSend = auth.username;
          else if (auth?.access || auth?.token) {
            const token = auth?.access || auth?.token;
            try {
              const payload = JSON.parse(atob((token || '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
              if (payload?.user) userToSend = payload.user;
              else if (payload?.username) userToSend = payload.username;
            } catch {}
          }
        } catch {}
      }

      // normalize fields: experience/education -> simple strings; fees -> integer
      const makeExperienceString = (exp: any) => {
        if (!exp) return '';
        if (typeof exp === 'string') return exp;
        if (Array.isArray(exp)) {
          return exp
            .map((e) => {
              if (!e) return '';
              if (typeof e === 'string') return e;
              const parts: string[] = [];
              if (e.position) parts.push(e.position);
              if (e.hospital) parts.push(e.hospital);
              if (e.duration) parts.push(e.duration);
              return parts.join(' - ');
            })
            .filter(Boolean)
            .join('\n');
        }
        return String(exp);
      };

      const makeEducationString = (edu: any) => {
        if (!edu) return '';
        if (typeof edu === 'string') return edu;
        if (Array.isArray(edu)) {
          return edu
            .map((e) => {
              if (!e) return '';
              if (typeof e === 'string') return e;
              const parts: string[] = [];
              if (e.degree) parts.push(e.degree.trim());
              if (e.institution) parts.push(e.institution.trim());
              if (e.year) parts.push(String(e.year).trim());
              return parts.join(' - ');
            })
            .filter(Boolean)
            .join('\n');
        }
        return String(edu);
      };

      const makeFeesInt = (feesArr: any) => {
        if (feesArr == null) return 0;
        if (typeof feesArr === 'number') return Math.floor(feesArr);
        if (typeof feesArr === 'string') {
          const n = Number(feesArr.replace(/[^0-9.-]+/g, ''));
          return Number.isFinite(n) ? Math.floor(n) : 0;
        }
        if (Array.isArray(feesArr)) {
          for (const f of feesArr) {
            if (!f) continue;
            if (typeof f === 'number') return Math.floor(f);
            if (typeof f === 'string') {
              const n = Number(f.replace(/[^0-9.-]+/g, ''));
              if (Number.isFinite(n)) return Math.floor(n);
            }
            if (typeof f === 'object' && f.amount != null) {
              const n = Number(f.amount);
              if (Number.isFinite(n)) return Math.floor(n);
            }
          }
          return 0;
        }
        return 0;
      };

      const payloadBody = {
        about: bio.about || '',
        experience: makeExperienceString(bio.experience),
        education: makeEducationString(bio.education),
        fees: makeFeesInt(bio.fees),
        user: userToSend,
      };

      const response = await fetch('http://127.0.0.1:8000/main/doctor/bio/', {
        method: 'POST',
        headers,
        body: JSON.stringify(payloadBody),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(JSON.stringify(data));
      }

      dispatch({ type: UPDATE_BIO_SUCCESS, payload: data });
      return data;
    } catch (error: any) {
      dispatch({ type: UPDATE_BIO_FAILURE, payload: error.message });
      throw error;
    }
  };



