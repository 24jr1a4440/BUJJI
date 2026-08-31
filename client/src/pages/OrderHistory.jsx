import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getOrders } from '../api/orderApi';
import '../styles/OrderHistory.css';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const ORDERS_PER_PAGE = 5; // Or any number you prefer
  const { currentUser } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      if (!currentUser) {
        setError('You must be logged in to view your order history.');
        setLoading(false);
        return;
      }

      try {
        const token = await currentUser.getIdToken();
        const { orders: userOrders, totalPages: newTotalPages } = await getOrders(token, currentPage, ORDERS_PER_PAGE);
        setOrders(userOrders || []);
        setTotalPages(newTotalPages || 1);
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to fetch orders.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [currentUser, currentPage]);

  if (loading) {
    return <div className="order-history-page"><p>Loading your orders...</p></div>;
  }

  if (error) {
    return <div className="order-history-page"><p className="error-message">{error}</p></div>;
  }

  if (orders.length === 0) {
    return <div className="order-history-page"><p>You have no past orders.</p></div>;
  }

  return (
    <div className="order-history-page">
      <h1>Your Orders</h1>
      <div className="order-list">
        {orders.map(order => (
          <div key={order._id} className="order-card">
            <div className="order-card-header">
              <div>
                <p><strong>Order ID:</strong> {order._id}</p>
                <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <p className="order-total"><strong>Total: ₹{order.totalAmount.toFixed(2)}</strong></p>
            </div>
            <div className="order-card-body">
              <h4>Items:</h4>
              <ul>
                {order.items.map(item => (
                  <li key={item.product}>
                    {item.quantity} x {item.product.name} @ ₹{item.price.toFixed(2)}
                  </li>
                ))}
              </ul>
              <h4>Shipping Address:</h4>
              <p>
                {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}
              </p>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination-controls">
          <button onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;