import React, { useEffect, useReducer, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import AddressForm from '../components/AddressForm';
import ConfirmationModal from '../components/ConfirmationModal';
import Notification from '../components/Notification';
import PaymentForm from '../components/PaymentForm';
import {
  getAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
} from '../api/addressApi';
import { createOrder } from '../api/orderApi';
import { createPaymentIntent } from '../api/paymentApi';
import PaymentRequestButton from '../components/PaymentRequestButton';
import RazorpayPayment from './Payment';
import '../styles/checkout.css';

// Make sure to put this outside of the component render to avoid recreating on every render.
/*
const stripePromise = loadStripe('pk_test_51PZ8dNSG1j4Wv622013f4v6Q16bK34Q42y854y64234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234234-YOUR_STRIPE_PUBLIC_KEY'); // Replace with your actual public key

*/
const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripePublishableKey ? loadStripe(stripePublishableKey) : null;

const initialState = {
  addresses: [],
  selectedAddress: null,
  showAddressForm: false,
  editingAddress: null,
  loadingAction: { type: 'fetch', id: null },
  isPlacingOrder: false,
  successMessage: '',
  error: '',
  isModalOpen: false,
  addressToDelete: null,
};

function checkoutReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loadingAction: { type: 'fetch', id: null }, error: '' };
    case 'FETCH_SUCCESS':
      return { ...state, loadingAction: null, addresses: action.payload };
    case 'FETCH_FAILURE':
      return { ...state, loadingAction: null, error: action.payload, successMessage: '' };
    case 'SELECT_ADDRESS':
      return { ...state, selectedAddress: action.payload };
    case 'OPEN_NEW_ADDRESS_FORM':
      return { ...state, showAddressForm: true, editingAddress: null };
    case 'OPEN_EDIT_ADDRESS_FORM':
      return { ...state, showAddressForm: true, editingAddress: action.payload };
    case 'CLOSE_ADDRESS_FORM':
      return { ...state, showAddressForm: false, editingAddress: null };
    case 'SAVE_START':
      return { ...state, loadingAction: { type: 'save', id: action.payload?._id || 'new' }, error: '', successMessage: '' };
    case 'CREATE_SUCCESS':
      return {
        ...state,
        loadingAction: null,
        showAddressForm: false,
        successMessage: 'Address added successfully!',
        addresses: [...state.addresses, action.payload],
        selectedAddress: action.payload._id,
      };
    case 'UPDATE_SUCCESS':
      return {
        ...state,
        loadingAction: null,
        showAddressForm: false,
        successMessage: 'Address updated successfully!',
        editingAddress: null,
        addresses: state.addresses.map(addr =>
          addr._id === action.payload._id ? action.payload : addr
        ),
      };
    case 'SAVE_FAILURE':
      return { ...state, loadingAction: null, error: action.payload, successMessage: '' };
    case 'OPEN_DELETE_MODAL':
      return { ...state, isModalOpen: true, addressToDelete: action.payload };
    case 'CLOSE_DELETE_MODAL':
      return { ...state, isModalOpen: false, addressToDelete: null };
    case 'DELETE_START':
      return { ...state, loadingAction: { type: 'delete', id: state.addressToDelete?._id }, error: '' };
    case 'DELETE_SUCCESS':
      return {
        ...state,
        loadingAction: null,
        isModalOpen: false,
        successMessage: 'Address deleted successfully!',
        addresses: state.addresses.filter(
          addr => addr._id !== state.addressToDelete._id
        ),
        addressToDelete: null,
      };
    case 'DELETE_FAILURE':
      return {
        ...state,
        loadingAction: null,
        isModalOpen: false,
        error: action.payload,
        addressToDelete: null,
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, successMessage: '' };
    case 'CLEAR_NOTIFICATIONS':
      return { ...state, error: '', successMessage: '' };
    case 'PLACE_ORDER_START':
      return { ...state, isPlacingOrder: true, error: '', successMessage: '' };
    case 'PLACE_ORDER_SUCCESS':
      return { ...state, isPlacingOrder: false, successMessage: 'Order placed successfully!' };
    case 'PLACE_ORDER_FAILURE':
      return { ...state, isPlacingOrder: false, error: action.payload };
    case 'SET_SELECTED_ADDRESS':
      return { ...state, selectedAddress: action.payload, error: '' };
    default:
      return state;
  }
}

function CheckoutPage() {
  const { currentUser } = useAuth();
  const { cart, clearCart } = useCart();
  const [state, dispatch] = useReducer(checkoutReducer, initialState);
  const navigate = useNavigate();
  const paymentFormRef = useRef(null);
  const [paymentRequest, setPaymentRequest] = useState(null);
  const stripe = useStripe();
  const elements = useElements();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal > 499 ? 0 : 40;
  const totalAmount = subtotal + deliveryFee;

  // --- Create Payment Request for Apple Pay / Google Pay ---
  useEffect(() => {
    if (stripe && elements && totalAmount > 0) {
      const pr = stripe.paymentRequest({
        country: 'IN',
        currency: 'inr',
        total: {
          label: 'Total Amount',
          amount: Math.round(totalAmount * 100),
        },
        requestPayerName: true,
        requestPayerEmail: true,
      });

      pr.canMakePayment().then(result => {
        if (result) {
          setPaymentRequest(pr);
        }
      });
    }
  }, [stripe, elements, totalAmount]);

  // --- Handle Payment Request Events ---
  useEffect(() => {
    if (paymentRequest && currentUser) {
      paymentRequest.on('paymentmethod', async (ev) => {
        dispatch({ type: 'PLACE_ORDER_START' });

        try {
          // 1. Create a PaymentIntent on your backend
          const token = await currentUser.getIdToken();
          const { clientSecret } = await createPaymentIntent(totalAmount, token);

          // 2. Confirm the PaymentIntent with the payment method from the event
          const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(
            clientSecret,
            { payment_method: ev.paymentMethod.id },
            { handleActions: false }
          );

          if (confirmError) {
            ev.complete('fail');
            throw new Error(confirmError.message);
          }

          if (paymentIntent.status === "requires_action") {
            ev.complete('success');
            const { error: actionError } = await stripe.confirmCardPayment(clientSecret);
            if (actionError) {
              throw new Error(actionError.message);
            }
          } else {
            ev.complete('success');
          }

          // 3. Create the order in your database
          const orderPayload = {
            items: cart.map(item => ({ product: item.id, quantity: item.qty, price: item.price })),
            shippingAddress: state.selectedAddress,
            totalAmount,
            paymentIntentId: paymentIntent.id,
          };
          await createOrder(orderPayload, token);

          // 4. Finalize UI
          dispatch({ type: 'PLACE_ORDER_SUCCESS' });
          clearCart();
          navigate('/order-success');

        } catch (err) {
          const message = err.response?.data?.message || err.message || 'Payment failed. Please try again.';
          dispatch({ type: 'PLACE_ORDER_FAILURE', payload: message });
        }
      });
    }
  }, [paymentRequest, stripe, currentUser, totalAmount, cart, state.selectedAddress, clearCart, navigate]);

  useEffect(() => {
    // Automatically select the first address when addresses are fetched
    if (state.addresses.length > 0 && !state.selectedAddress) {
      dispatch({ type: 'SET_SELECTED_ADDRESS', payload: state.addresses[0]._id });
    }
  }, [state.addresses, state.selectedAddress]);

  // Effect to clear notifications after a delay
  useEffect(() => {
    if (state.successMessage) {
      const timer = setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATIONS' });
      }, 3000); // Notifications will disappear after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [state.successMessage]);

  useEffect(() => {
    const fetchUserAddresses = async () => {
      if (!currentUser) {
        dispatch({ type: 'FETCH_FAILURE', payload: 'Please log in.' });
        return;
      }
      dispatch({ type: 'FETCH_START' });
      try {
        const token = await currentUser.getIdToken();
        const fetchedAddresses = await getAddresses(token);
        dispatch({ type: 'FETCH_SUCCESS', payload: fetchedAddresses });
      } catch (err) {
        const message = err.response?.data?.message || err.message;
        dispatch({ type: 'FETCH_FAILURE', payload: `Failed to fetch addresses: ${message}` });
      }
    };
    fetchUserAddresses();
  }, [currentUser]);

  const handleSaveAddress = async (addressData) => {
    if (!currentUser) {
      dispatch({ type: 'SET_ERROR', payload: 'You must be logged in.' });
      return;
    }
    dispatch({ type: 'SAVE_START', payload: state.editingAddress });
    try {
      const token = await currentUser.getIdToken();
      if (state.editingAddress) {
        const updated = await updateAddress(state.editingAddress._id, addressData, token);
        dispatch({ type: 'UPDATE_SUCCESS', payload: updated });
      } else {
        const savedAddress = await createAddress(addressData, token);
        dispatch({ type: 'CREATE_SUCCESS', payload: savedAddress });
      }
    } catch (err) {
      const message = err.response?.data?.message || err.message;
      dispatch({ type: 'SAVE_FAILURE', payload: `Failed to save address: ${message}` });
    }
  };

  const handleDeleteAddress = async () => {
    if (!currentUser || !state.addressToDelete) return;
    dispatch({ type: 'DELETE_START' });
    try {
      const token = await currentUser.getIdToken();
      await deleteAddress(state.addressToDelete._id, token);
      dispatch({ type: 'DELETE_SUCCESS' });
    } catch (err) {
      const message = err.response?.data?.message || err.message;
      dispatch({ type: 'DELETE_FAILURE', payload: `Failed to delete address: ${message}` });
    }
  };

  const handlePlaceOrder = async () => {
    if (!state.selectedAddress) {
      dispatch({ type: 'SET_ERROR', payload: 'Please select a shipping address.' });
      return;
    }
    if (!currentUser) {
      dispatch({ type: 'SET_ERROR', payload: 'You must be logged in to place an order.' });
      return;
    }

    dispatch({ type: 'PLACE_ORDER_START' });

    try {
      // --- 1. Create a Payment Intent on your backend ---
      const token = await currentUser.getIdToken();
      const { clientSecret } = await createPaymentIntent(totalAmount, token);

      // --- 2. Confirm the payment on the frontend ---
      if (!paymentFormRef.current) {
        throw new Error('Payment form is not available.');
      }
      const paymentResult = await paymentFormRef.current.processPayment(clientSecret);

      // --- 3. Create Order Payload ---
      const orderPayload = {
        items: cart.map(item => ({ product: item.id, quantity: item.qty, price: item.price })),
        shippingAddress: state.selectedAddress,
        totalAmount,
        paymentIntentId: paymentResult.paymentIntentId, // Include payment result
      };

      // --- 4. Create Order in your database ---
      await createOrder(orderPayload, token);
      dispatch({ type: 'PLACE_ORDER_SUCCESS' });
      navigate('/order-success');
      clearCart();
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Could not place order. Please try again.';
      dispatch({ type: 'PLACE_ORDER_FAILURE', payload: message });
    }
  };

  return (
    <div className="checkoutPage">
      <h1>Checkout</h1>
      <Notification message={state.successMessage || state.error} type={state.error ? 'error' : 'success'} />
      {state.error && <p className="errorMessage">{state.error}</p>}
      <div className="checkout-grid">
        <div className="checkout-main">
          <div className="checkout-section">
            <h2>Shipping Address</h2>
            {state.loadingAction?.type === 'fetch' ? (
              <p>Loading addresses...</p>
            ) : (
              <div className="address-list">
                {state.addresses.map(address => (
                  <div
                    key={address._id}
                    className={`address-card ${state.selectedAddress === address._id ? 'selected' : ''}`}
                    onClick={() => !state.showAddressForm && dispatch({ type: 'SET_SELECTED_ADDRESS', payload: address._id })}
                  >
                    <p><strong>{address.name || 'Address'}</strong></p>
                    <p>{address.street}</p>
                    <p>{`${address.city}, ${address.state} ${address.zipCode}`}</p>
                    <div className="address-card-actions">
                      <button onClick={() => dispatch({ type: 'OPEN_EDIT_ADDRESS_FORM', payload: address })} disabled={!!state.loadingAction} >
                        {state.loadingAction?.type === 'save' && state.loadingAction?.id === address._id ? '...' : 'Edit'}
                      </button>
                      <button
                        onClick={() => dispatch({ type: 'OPEN_DELETE_MODAL', payload: address })}
                        disabled={!!state.loadingAction}
                        className="delete-btn"
                      >
                        {state.loadingAction?.type === 'delete' &&
                        state.loadingAction?.id === address._id
                          ? '...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                ))}
                {!state.showAddressForm && (
                  <button className="add-address-btn" onClick={() => dispatch({ type: 'OPEN_NEW_ADDRESS_FORM' })}>
                    + Add a new address
                  </button>
                )}
              </div>
            )}
            {state.showAddressForm && (
              <AddressForm
                onSave={handleSaveAddress}
                onCancel={() => dispatch({ type: 'CLOSE_ADDRESS_FORM' })}
                newAddress={state.editingAddress || {}}
                isLoading={state.loadingAction?.type === 'save'}
              />
            )}
          </div>

          {/* --- Payment Method Section --- */}
          <div className="checkout-section">
            <h2>Payment Method</h2>
            <p>All transactions are secure and encrypted.</p>
            {/*
              The PaymentRequestButton is displayed if Apple Pay or Google Pay
              are available. It provides a faster checkout experience.
            */}
            {paymentRequest && <PaymentRequestButton paymentRequest={paymentRequest} />}

            {/* Divider for separation */}
            {paymentRequest && <div className="payment-divider"><span>OR</span></div>}

            {/* --- Manual Card Entry Form --- */}
            <PaymentForm
              ref={paymentFormRef}
              amount={totalAmount}
              isPlacingOrder={state.isPlacingOrder}
            />
          </div>
          {/* ... other checkout sections like Payment ... */}
        </div>
        <div className="checkout-section order-summary">
          <h2>Order Summary</h2>
          <div className="summary-item"><span>Subtotal:</span> <span>₹{subtotal.toFixed(2)}</span></div>
          <div className="summary-item"><span>Delivery Fee:</span> <span>₹{deliveryFee.toFixed(2)}</span></div>
          <div className="summary-total"><span>Total:</span> <span>₹{totalAmount.toFixed(2)}</span></div>
          <button
            className="place-order-btn"
            onClick={handlePlaceOrder}
            disabled={state.isPlacingOrder || cart.length === 0}
          >
            {state.isPlacingOrder ? (
              <>
                <span className="spinner"></span>
                <span>Placing Order...</span>
              </>
            ) : 'Place Order'}
          </button>
        </div>
      </div>
      <ConfirmationModal
        isOpen={state.isModalOpen}
        onClose={() => dispatch({ type: 'CLOSE_DELETE_MODAL' })}
        onConfirm={handleDeleteAddress}
        isLoading={state.loadingAction?.type === 'delete'}
        title="Delete Address"
        message="Are you sure you want to delete this address? This action cannot be undone."
      />
    </div>
  );
}

export default function Checkout() {
  if (!stripePromise) {
    return <RazorpayPayment />;
  }

  return (
    <Elements stripe={stripePromise}>
      <CheckoutPage />
    </Elements>
  );
}
