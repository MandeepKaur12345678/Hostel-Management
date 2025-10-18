import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ComplaintForm from './ComplaintForm';
import ComplaintList from './ComplaintList';
import FeeList from './FeeList';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [complaints, setComplaints] = useState([]);
  const [loadingComplaints, setLoadingComplaints] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = JSON.parse(localStorage.getItem('user'));
    
    if (!token || !userData) {
      navigate('/login');
    } else {
      setUser(userData);
    }
  }, [navigate]);

  useEffect(() => {
    if (activeTab === 'complaints') {
      fetchComplaints();
    }
  }, [activeTab]);

  const fetchComplaints = async () => {
    setLoadingComplaints(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/complaints', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data);
    } catch (error) {
      console.error('Error fetching complaints:', error);
      alert('Failed to load complaints');
    } finally {
      setLoadingComplaints(false);
    }
  };

  const handleComplaintAdded = () => {
    fetchComplaints(); // Refresh complaints list after new complaint
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Calculate fee statistics for dashboard
  const calculateFeeStats = () => {
    // This would typically come from API, but for now we'll calculate from local data
    const totalFees = 0;
    const paidFees = 0;
    const pendingFees = 0;
    const totalAmount = 0;
    
    return { totalFees, paidFees, pendingFees, totalAmount };
  };

  const feeStats = calculateFeeStats();

  if (!user) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '15px 20px', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
      }}>
        <div>
          <h1 style={{ margin: 0, color: '#333' }}>🏠 Hostel Management</h1>
          <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Student Portal</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span>Welcome, <strong>{user.name}</strong></span>
          <button 
            onClick={logout}
            style={{ 
              padding: '8px 16px', 
              backgroundColor: '#dc3545', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)' }}>
        {/* Sidebar */}
        <div style={{ 
          width: '250px', 
          backgroundColor: '#fff', 
          padding: '20px',
          boxShadow: '2px 0 4px rgba(0,0,0,0.1)'
        }}>
          <div 
            onClick={() => setActiveTab('profile')}
            style={{ 
              padding: '12px 15px', 
              marginBottom: '8px',
              backgroundColor: activeTab === 'profile' ? '#007bff' : 'transparent',
              color: activeTab === 'profile' ? 'white' : '#333',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: activeTab === 'profile' ? 'bold' : 'normal'
            }}
          >
            👤 My Profile
          </div>
          <div 
            onClick={() => setActiveTab('complaints')}
            style={{ 
              padding: '12px 15px', 
              marginBottom: '8px',
              backgroundColor: activeTab === 'complaints' ? '#007bff' : 'transparent',
              color: activeTab === 'complaints' ? 'white' : '#333',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: activeTab === 'complaints' ? 'bold' : 'normal'
            }}
          >
            ⚡ Complaints
          </div>
          <div 
            onClick={() => setActiveTab('fees')}
            style={{ 
              padding: '12px 15px', 
              marginBottom: '8px',
              backgroundColor: activeTab === 'fees' ? '#007bff' : 'transparent',
              color: activeTab === 'fees' ? 'white' : '#333',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: activeTab === 'fees' ? 'bold' : 'normal'
            }}
          >
            💰 Fee Status
          </div>
          <div 
            onClick={() => setActiveTab('room')}
            style={{ 
              padding: '12px 15px', 
              marginBottom: '8px',
              backgroundColor: activeTab === 'room' ? '#007bff' : 'transparent',
              color: activeTab === 'room' ? 'white' : '#333',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: activeTab === 'room' ? 'bold' : 'normal'
            }}
          >
            🏠 My Room
          </div>
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, padding: '30px' }}>
          {activeTab === 'profile' && (
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>My Profile</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <p><strong>Name:</strong> {user.name}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Phone:</strong> {user.phone || 'Not provided'}</p>
                  <p><strong>Course:</strong> {user.course || 'Not provided'}</p>
                </div>
                <div>
                  <p><strong>Year:</strong> {user.year || 'Not provided'}</p>
                  <p><strong>Role:</strong> {user.role}</p>
                  <p><strong>Student ID:</strong> {user._id ? user._id.substring(0, 8) + '...' : 'N/A'}</p>
                  <p><strong>Joined:</strong> {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
                </div>
              </div>
              
              {/* Quick Stats */}
              <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Quick Stats</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
                  <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#e7f3ff', borderRadius: '6px' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>{complaints.length}</div>
                    <div style={{ fontSize: '14px', color: '#666' }}>Complaints</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff3cd', borderRadius: '6px' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffc107' }}>{feeStats.pendingFees}</div>
                    <div style={{ fontSize: '14px', color: '#666' }}>Pending Fees</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#d4edda', borderRadius: '6px' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>{feeStats.paidFees}</div>
                    <div style={{ fontSize: '14px', color: '#666' }}>Paid Fees</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'complaints' && (
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2 style={{ color: '#333', marginBottom: '30px' }}>Complaints & Maintenance</h2>
              
              <div style={{ display: 'grid', gap: '30px' }}>
                <ComplaintForm onComplaintAdded={handleComplaintAdded} />
                <ComplaintList complaints={complaints} loading={loadingComplaints} />
              </div>
            </div>
          )}

          {activeTab === 'fees' && (
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2 style={{ color: '#333', marginBottom: '30px' }}>Fee Management</h2>
              <FeeList />
            </div>
          )}

          {activeTab === 'room' && (
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>My Room Details</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                {/* Room Information */}
                <div>
                  <h3 style={{ color: '#333', marginBottom: '15px' }}>Room Information</h3>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#e7f3ff', 
                    borderRadius: '8px',
                    border: '1px solid #b3d9ff'
                  }}>
                    <div style={{ marginBottom: '15px' }}>
                      <p style={{ margin: '5px 0' }}><strong>Room Number:</strong> A-101</p>
                      <p style={{ margin: '5px 0' }}><strong>Floor:</strong> 1st Floor</p>
                      <p style={{ margin: '5px 0' }}><strong>Block:</strong> A Block</p>
                      <p style={{ margin: '5px 0' }}><strong>Room Type:</strong> AC Double Sharing</p>
                    </div>
                    <div style={{ 
                      padding: '10px', 
                      backgroundColor: '#d4edda', 
                      borderRadius: '4px',
                      textAlign: 'center'
                    }}>
                      <strong style={{ color: '#155724' }}>✓ Currently Allocated</strong>
                    </div>
                  </div>
                </div>

                {/* Roommate Information */}
                <div>
                  <h3 style={{ color: '#333', marginBottom: '15px' }}>Roommate Information</h3>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#fff3cd', 
                    borderRadius: '8px',
                    border: '1px solid #ffeaa7'
                  }}>
                    <div style={{ marginBottom: '15px' }}>
                      <p style={{ margin: '5px 0' }}><strong>Name:</strong> Rajesh Kumar</p>
                      <p style={{ margin: '5px 0' }}><strong>Course:</strong> B.Tech CSE</p>
                      <p style={{ margin: '5px 0' }}><strong>Year:</strong> 2nd Year</p>
                      <p style={{ margin: '5px 0' }}><strong>Contact:</strong> 9876543210</p>
                    </div>
                    <div style={{ 
                      padding: '10px', 
                      backgroundColor: '#fff', 
                      borderRadius: '4px',
                      border: '1px dashed #dee2e6'
                    }}>
                      <p style={{ margin: 0, color: '#6c757d', fontSize: '14px' }}>
                        Roommate details will be updated when allocated by admin.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Room Amenities */}
              <div style={{ marginTop: '30px' }}>
                <h3 style={{ color: '#333', marginBottom: '15px' }}>Room Amenities</h3>
                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8f9fa', 
                  borderRadius: '8px',
                  border: '1px solid #dee2e6'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                    <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff', borderRadius: '6px' }}>
                      <div style={{ fontSize: '24px' }}>🛏️</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>2 Beds</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff', borderRadius: '6px' }}>
                      <div style={{ fontSize: '24px' }}>💺</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Study Table</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff', borderRadius: '6px' }}>
                      <div style={{ fontSize: '24px' }}>🚪</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Wardrobe</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff', borderRadius: '6px' }}>
                      <div style={{ fontSize: '24px' }}>❄️</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>AC</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff', borderRadius: '6px' }}>
                      <div style={{ fontSize: '24px' }}>🚿</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Attached Bath</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '15px', backgroundColor: '#fff', borderRadius: '6px' }}>
                      <div style={{ fontSize: '24px' }}>📶</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>WiFi</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Maintenance Request Quick Action */}
              <div style={{ marginTop: '30px', textAlign: 'center' }}>
                <button 
                  onClick={() => setActiveTab('complaints')}
                  style={{ 
                    padding: '12px 24px', 
                    backgroundColor: '#007bff', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}
                >
                  🛠️ Submit Room Maintenance Request
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;