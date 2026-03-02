import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/rootReducer';


import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { createPaymentIntent } from '../api/index';

const Payment: React.FC = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { doctor, selectedDate, selectedSlot } = location.state || {};
  const token = useSelector((state: RootState) => state.users.token);
  


  const stripe = useStripe();
  const elements = useElements();

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'wallet' | 'clinic'>('card');
  const [cardholderName, setCardholderName] = useState('');
  const [loading, setLoading] = useState(false);

  const consultationFee = doctor?.consultationFee || 2000;
  const serviceCharges = 100;
  const discount = 0;
  const totalAmount = consultationFee + serviceCharges - discount;

  // Handle Stripe Payment
  // const handlePayment = async () => {
  //   // inside handlePayment()
  //   setLoading(true);
  //   const { clientSecret } = await createPaymentIntent(totalAmount * 100, token);
  //   console.log("clientSecret", clientSecret);
  //   setLoading(false);
  // };
  const handlePayment = async () => {
  if (!stripe || !elements) return;
  if (!cardholderName && paymentMethod === 'card') {
    alert('Please enter cardholder name');
    return;
  }

  setLoading(true);

  try {
    // 1️⃣ Call backend to create PaymentIntent
    const { clientSecret } = await createPaymentIntent(totalAmount * 100, token);
    console.log("clientSecret", clientSecret);

    if (paymentMethod === 'card') {
      // 2️⃣ Confirm card payment
      const cardElement = elements.getElement(CardElement)!;
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: { name: cardholderName }
        }
      });

      if (result.error) {
        alert(result.error.message);
      } else if (result.paymentIntent?.status === 'succeeded') {
        alert('Payment Successful! 🎉'); // ✅ success popup
        navigate(`/booking-confirmation/${doctorId}`, {
          state: { doctor, selectedDate, selectedSlot, paymentMethod, totalAmount }
        });
      }
    } else {
      // Wallet or Clinic payment simulation
      setTimeout(() => {
        alert('Payment Successful! 🎉'); // ✅ success popup
        navigate(`/booking-confirmation/${doctorId}/`, {
          state: { doctor, selectedDate, selectedSlot, paymentMethod, totalAmount }
        });
      }, 500);
    }
  } catch (error) {
    console.error(error);
    alert('Payment failed. Try again.');
  }

  setLoading(false);
};


  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No booking information found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-700"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center text-sm text-gray-600">
            <a href="/" className="hover:text-blue-600">Find Doctor</a>
            <span className="mx-2">›</span>
            <a href={`/doctor/${doctorId}`} className="hover:text-blue-600">Select Slot</a>
            <span className="mx-2">›</span>
            <span className="text-blue-600 font-medium">Payment</span>
            <span className="mx-2">›</span>
            <span className="text-gray-400">Confirmation</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-2xl font-bold mb-2">Complete Your Booking</h2>
              <p className="text-gray-600 mb-6">
                Securely pay for your appointment with {doctor.name}
              </p>

              {/* Payment Method Selection */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4">Select Payment Method</h3>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 border-2 rounded-lg text-center transition-all ${paymentMethod === 'card'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <div className="text-3xl mb-2">💳</div>
                    <div className="font-medium">Credit / Debit Card</div>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('wallet')}
                    className={`p-4 border-2 rounded-lg text-center transition-all ${paymentMethod === 'wallet'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <div className="text-3xl mb-2">💰</div>
                    <div className="font-medium">Digital Wallets</div>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('clinic')}
                    className={`p-4 border-2 rounded-lg text-center transition-all ${paymentMethod === 'clinic'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <div className="text-3xl mb-2">🏥</div>
                    <div className="font-medium">Pay at Clinic</div>
                  </button>
                </div>
              </div>

              {/* Card Payment Form */}
              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter name as on card"
                      value={cardholderName}
                      onChange={(e) => setCardholderName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Card Details
                    </label>
                    <div className="p-3 border border-gray-300 rounded-lg">
                      <CardElement
                        options={{
                          style: {
                            base: { fontSize: '16px', color: '#32325d' },
                            invalid: { color: '#fa755a' }
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Wallet & Clinic info remain the same */}
              {paymentMethod === 'wallet' && (
                <div className="space-y-3">
                  <p>Select your wallet option (simulation).</p>
                </div>
              )}

              {paymentMethod === 'clinic' && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <p>Pay at clinic option selected.</p>
                </div>
              )}

              {/* Payment Button */}
              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Processing...' : `Pay Securely PKR ${totalAmount.toLocaleString()}`}
              </button>
            </div>
          </div>

          {/* Right Column - Appointment Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-4">
              <h3 className="font-bold text-lg mb-4">Appointment Summary</h3>
              <div className="flex gap-4 mb-4 pb-4 border-b">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                  {doctor.name.split(' ')[1][0]}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold">{doctor.name}</h4>
                  <p className="text-sm text-blue-600">{doctor.specialization?.split(',')[0]}</p>
                </div>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold">Total Payable</span>
                <span className="text-2xl font-bold text-blue-600">
                  PKR {totalAmount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
