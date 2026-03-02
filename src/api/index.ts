const API_BASE_URL = 'http://localhost:8000'; // Adjust this to your backend URL

export const fetchDoctorsBySpecialization = async (specialization: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/main/doctors?specialization=${encodeURIComponent(specialization)}`);
    if (!response.ok) {
      throw new Error('Failed to fetch doctors');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching doctors:', error);
    throw error;
  }
};

export const updateDoctorAvailability = async (availability: { date: string; startTime: string; endTime: string }, token?: string) => {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const response = await fetch(`${API_BASE_URL}/main/doctor/availability/`, {
      method: 'POST', // or PUT, depending on your API
      headers,
      body: JSON.stringify({
        date: availability.date,
        start_time: availability.startTime,
        end_time: availability.endTime,
      }),
    });
    if (!response.ok) {
      throw new Error('Failed to update availability');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating availability:', error);
    throw error;
  }
};

export const fetchDoctorSlots = async (doctorId: number, date: string, token?: string) => {
  try {
    console.log(`Fetching slots for doctor ${doctorId} on date ${date}`);
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const response = await fetch(`${API_BASE_URL}/main/doctor/${doctorId}/slots/?date=${encodeURIComponent(date)}`, {
      headers,
    });
    if (!response.ok) {
      throw new Error('Failed to fetch slots');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching slots:', error);
    throw error;
  }
};

export const requestAppointment = async (
  payload: {
    doctor: number;
    date: string;
    startTime: string;
  },
  token?: string
) => {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(
      `${API_BASE_URL}/main/appointments/request/`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          doctor: payload.doctor,
          date: payload.date,
          start_time: payload.startTime,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData?.detail || 'Failed to request appointment');
    }

    return await response.json();
  } catch (error) {
    console.error('Error requesting appointment:', error);
    throw error;
  }
};


// frontend/src/api/payment.ts
export const createPaymentIntent = async (amount: number, token?: string) => {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}/main/api/create-payment-intent`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ amount }), // amount in cents
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData?.detail || 'Failed to create payment intent');
    }

    const data = await response.json();
    return data; // { clientSecret: '...' }
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw error;
  }
};
