import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FeeList = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFee, setSelectedFee] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentData, setPaymentData] = useState({
    paymentMethod: 'online',
    transactionId: ''
  });

  useEffect(() => {
    fetchFees();
  }, []);

  const fetchFees = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/fees/student', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFees(res.data);
    } catch (error) {
      console.error('Error fetching fees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayFee = (fee) => {
    setSelectedFee(fee);
    setShowPaymentModal(true);
  };

  const processPayment = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/fees/${selectedFee._id}/pay`, paymentData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Payment successful!');
      setShowPaymentModal(false);
      setSelectedFee(null);
      setPaymentData({ paymentMethod: 'online', transactionId: '' });
      fetchFees(); // Refresh fees list
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return '#28a745';
      case 'pending': return '#ffc107';
      case 'overdue': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status, dueDate) => {
    if (status === 'paid') return 'Paid';
    if (new Date(dueDate) < new Date() && status === 'pending') return 'Overdue';
    return 'Pending';
  };

  const calculateDaysRemaining = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Calculate fee statistics
  const totalPending = fees.filter(fee => getStatusText(fee.status, fee.dueDate) === 'Pending').length;
  const totalOverdue = fees.filter(fee => getStatusText(fee.status, fee.dueDate) === 'Overdue').length;
  const totalPaid = fees.filter(fee => getStatusText(fee.status, fee.dueDate) === 'Paid').length;
  const totalAmount = fees.reduce((sum, fee) => sum + fee.amount, 0);

  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading fees...</div>;
  }

  return (
    <div>
      {/* Fee Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginBottom: '30px' }}>
        <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#fff3cd', borderRadius: '8px', border: '1px solid #ffeaa7' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffc107' }}>{totalPending}</div>
          <div style={{ fontSize: '14px', color: '#666' }}>Pending Fees</div>
        </div>
        <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f8d7da', borderRadius: '8px', border: '1px solid #f5c6cb' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc3545' }}>{totalOverdue}</div>
          <div style={{ fontSize: '14px', color: '#666' }}>Overdue Fees</div>
        </div>
        <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#d4edda', borderRadius: '8px', border: '1px solid #c3e6cb' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>{totalPaid}</div>
          <div style={{ fontSize: '14px', color: '#666' }}>Paid Fees</div>
        </div>
        <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#e7f3ff', borderRadius: '8px', border: '1px solid #b3d9ff' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>₹{totalAmount}</div>
          <div style={{ fontSize: '14px', color: '#666' }}>Total Amount</div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ color: '#333', margin: 0 }}>My Fee Records</h3>
        <span style={{ color: '#666' }}>Total: {fees.length}</span>
      </div>

      {fees.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          backgroundColor: '#f8f9fa', 
          borderRadius: '8px',
          border: '2px dashed #dee2e6'
        }}>
          <p style={{ color: '#6c757d', fontSize: '18px', margin: 0 }}>No fee records found.</p>
          <p style={{ color: '#6c757d', marginTop: '10px' }}>Your fee records will appear here when added by admin.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {fees.map((fee) => {
            const status = getStatusText(fee.status, fee.dueDate);
            const daysRemaining = calculateDaysRemaining(fee.dueDate);
            
            return (
              <div 
                key={fee._id}
                style={{ 
                  backgroundColor: '#fff', 
                  padding: '20px', 
                  borderRadius: '8px', 
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  borderLeft: `4px solid ${getStatusColor(status)}`
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <h4 style={{ margin: 0, color: '#333' }}>Semester {fee.semester} Fee</h4>
                    <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                      Due: {new Date(fee.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <span 
                      style={{ 
                        padding: '4px 12px', 
                        backgroundColor: getStatusColor(status),
                        color: 'white',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}
                    >
                      {status}
                    </span>
                    <span 
                      style={{ 
                        padding: '8px 16px', 
                        backgroundColor: '#007bff',
                        color: 'white',
                        borderRadius: '4px',
                        fontSize: '16px',
                        fontWeight: 'bold'
                      }}
                    >
                      ₹{fee.amount}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px', fontSize: '14px', color: '#6c757d', marginBottom: '15px' }}>
                  <span><strong>Semester:</strong> {fee.semester}</span>
                  <span><strong>Due Date:</strong> {new Date(fee.dueDate).toLocaleDateString()}</span>
                  {status === 'pending' && (
                    <span style={{ color: daysRemaining < 0 ? '#dc3545' : daysRemaining < 7 ? '#ffc107' : '#28a745' }}>
                      <strong>{daysRemaining < 0 ? 'Overdue by ' : 'Due in '}</strong>
                      {Math.abs(daysRemaining)} days
                    </span>
                  )}
                  {fee.paidDate && (
                    <span><strong>Paid on:</strong> {new Date(fee.paidDate).toLocaleDateString()}</span>
                  )}
                </div>

                {status !== 'paid' && (
                  <button 
                    onClick={() => handlePayFee(fee)}
                    style={{ 
                      padding: '8px 16px', 
                      backgroundColor: '#28a745', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    Pay Now
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '8px',
            width: '400px',
            maxWidth: '90vw'
          }}>
            <h3 style={{ marginBottom: '20px' }}>Payment Details</h3>
            
            {selectedFee && (
              <div style={{ marginBottom: '20px' }}>
                <p><strong>Amount:</strong> ₹{selectedFee.amount}</p>
                <p><strong>Semester:</strong> {selectedFee.semester}</p>
                <p><strong>Due Date:</strong> {new Date(selectedFee.dueDate).toLocaleDateString()}</p>
              </div>
            )}

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Payment Method</label>
              <select
                value={paymentData.paymentMethod}
                onChange={(e) => setPaymentData({...paymentData, paymentMethod: e.target.value})}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="online">Online Payment</option>
                <option value="card">Credit/Debit Card</option>
                <option value="cash">Cash</option>
              </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Transaction ID (Optional)</label>
              <input
                type="text"
                value={paymentData.transactionId}
                onChange={(e) => setPaymentData({...paymentData, transactionId: e.target.value})}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                placeholder="Enter transaction ID if any"
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => setShowPaymentModal(false)}
                style={{ 
                  padding: '8px 16px', 
                  backgroundColor: '#6c757d', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button 
                onClick={processPayment}
                style={{ 
                  padding: '8px 16px', 
                  backgroundColor: '#28a745', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeeList;