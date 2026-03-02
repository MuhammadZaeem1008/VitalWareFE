import type { UserState } from './types';
import {
  REGISTER_DOCTOR_REQUEST,
  REGISTER_DOCTOR_SUCCESS,
  REGISTER_DOCTOR_FAILURE,
  REGISTER_PATIENT_REQUEST,
  REGISTER_PATIENT_SUCCESS,
  REGISTER_PATIENT_FAILURE,
  UPDATE_BIO_REQUEST,
  UPDATE_BIO_SUCCESS,
  UPDATE_BIO_FAILURE,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  type AllUserActions,
} from './action';

const _persisted = (() => {
  try {
    return JSON.parse(localStorage.getItem('auth') || 'null');
  } catch {
    return null;
  }
})();

const initialState: UserState = {
  loading: false,
  error: null,
  success: false,
  user: _persisted?.user || null,
  token: _persisted?.access || _persisted?.token || null,
  role: _persisted?.role || null,
};

export const usersReducer = (state = initialState, action: AllUserActions): UserState => {
  switch (action.type) {
    case REGISTER_DOCTOR_REQUEST:
    case REGISTER_PATIENT_REQUEST:
    case LOGIN_REQUEST:
      return { ...state, loading: true, error: null, success: false };
    case REGISTER_DOCTOR_SUCCESS:
    case REGISTER_PATIENT_SUCCESS:
      return { ...state, loading: false, success: true };
    case LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        user: (action as any).payload?.user || null,
        token: (action as any).payload?.access || (action as any).payload?.token || null,
        role: (action as any).payload?.role || null,
      };
    case UPDATE_BIO_REQUEST:
      return { ...state, loading: true, error: null };
    case UPDATE_BIO_SUCCESS:
      return { ...state, loading: false, success: true, doctorBio: (action as any).payload };
    case UPDATE_BIO_FAILURE:
      return { ...state, loading: false, error: (action as any).payload };
    case REGISTER_DOCTOR_FAILURE:
    case REGISTER_PATIENT_FAILURE:
    case LOGIN_FAILURE:
      return { ...state, loading: false, error: (action as any).payload, success: false };
    default:
      return state;
  }
};
