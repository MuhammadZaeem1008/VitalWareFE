import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Provider } from 'react-redux';
//@ts-ignore
import store from './redux/store';
import App from './App.tsx';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

// Use your PUBLISHABLE key here, NOT the secret key
const stripePromise = loadStripe('pk_test_51SkWROGze9JfRLwsgQiUNrM09zgS1nkBN3vsTAEpxaK2nNtJCPtyXLPcMUo58UjxXtu1irLqG4MFKUvuV77NHueh00Ub6eETvO');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      {/* Wrap App in Stripe Elements */}
      <Elements stripe={stripePromise}>
        <App />
      </Elements>
    </Provider>
  </StrictMode>
);
