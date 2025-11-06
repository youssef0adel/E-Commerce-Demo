import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useOrders } from '../contexts/OrderContext';

export default function Profile() {
  const { currentUser } = useAuth();
  const { listOrdersForUser, clearOrders } = useOrders();

  const orders = listOrdersForUser(currentUser?.id);

  return (
    <div className='container py-5'>
      <h4>Profile</h4>
      <div className="card mb-3">
        <div className="card-body">
          <p><strong>Name:</strong> {currentUser?.name}</p>
          <p><strong>Email:</strong> {currentUser?.email}</p>
        </div>
      </div>

      <h5>Orders</h5>
      {orders.length === 0 ? (
        <div className="alert alert-info">No orders yet</div>
      ) : (
        <div className="list-group mb-3">
          {orders.map(o => (
            <div key={o.id} className="list-group-item">
              <div className="d-flex justify-content-between">
                <div>
                  <div className="fw-semibold">Order {o.id}</div>
                  <small className="text-muted">{new Date(o.createdAt).toLocaleString()}</small>
                </div>
                <div>${Number(o.total).toFixed(2)}</div>
              </div>
            </div>
          ))}
        </div>
      )}
      <button className="btn btn-outline-danger" onClick={clearOrders}>Clear all orders</button>
    </div>
  );
}
