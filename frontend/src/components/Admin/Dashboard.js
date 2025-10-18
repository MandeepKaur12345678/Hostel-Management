import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({});
  const [students, setStudents] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = JSON.parse(localStorage.getItem('user'));
    
    if (!token || !userData) {
      navigate('/login');
    } else if (userData.role !== 'admin') {
      navigate('/student/dashboard');
    } else {
      setUser(userData);
      fetchDashboardStats();
    }
  }, [navigate]);

  useEffect(() => {
    if (activeTab === 'students') {
      fetchStudents();
    } else if (activeTab === 'complaints') {
      fetchComplaints();
    } else if (activeTab === 'rooms') {
      fetchRooms();
    }
  }, [activeTab]);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(res.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/admin/students', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudents(res.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchComplaints = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/admin/complaints', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data);
    } catch (error) {
      console.error('Error fetching complaints:', error);
    }
  };

  const fetchRooms = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/admin/rooms', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRooms(res.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const updateComplaintStatus = async (complaintId, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/admin/complaints/${complaintId}`, 
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchComplaints(); // Refresh complaints
      alert('Complaint status updated successfully!');
    } catch (error) {
      console.error('Error updating complaint:', error);
      alert('Failed to update complaint status');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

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
          <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Admin Portal</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span>Welcome, <strong>{user.name}</strong> (Admin)</span>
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
            onClick={() => setActiveTab('dashboard')}
            style={{ 
              padding: '12px 15px', 
              marginBottom: '8px',
              backgroundColor: activeTab === 'dashboard' ? '#007bff' : 'transparent',
              color: activeTab === 'dashboard' ? 'white' : '#333',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: activeTab === 'dashboard' ? 'bold' : 'normal'
            }}
          >
            📊 Dashboard
          </div>
          <div 
            onClick={() => setActiveTab('students')}
            style={{ 
              padding: '12px 15px', 
              marginBottom: '8px',
              backgroundColor: activeTab === 'students' ? '#007bff' : 'transparent',
              color: activeTab === 'students' ? 'white' : '#333',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: activeTab === 'students' ? 'bold' : 'normal'
            }}
          >
            👥 Students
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
            💰 Fees
          </div>
          <div 
            onClick={() => setActiveTab('rooms')}
            style={{ 
              padding: '12px 15px', 
              marginBottom: '8px',
              backgroundColor: activeTab === 'rooms' ? '#007bff' : 'transparent',
              color: activeTab === 'rooms' ? 'white' : '#333',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: activeTab === 'rooms' ? 'bold' : 'normal'
            }}
          >
            🏠 Rooms
          </div>
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, padding: '30px' }}>
          {activeTab === 'dashboard' && (
            <div>
              <h2 style={{ color: '#333', marginBottom: '30px' }}>Admin Dashboard</h2>
              
              {/* Statistics Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
                <div style={{ textAlign: 'center', padding: '25px', backgroundColor: '#e7f3ff', borderRadius: '8px', border: '1px solid #b3d9ff' }}>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>{stats.totalStudents || 0}</div>
                  <div style={{ fontSize: '16px', color: '#666', marginTop: '8px' }}>Total Students</div>
                </div>
                <div style={{ textAlign: 'center', padding: '25px', backgroundColor: '#fff3cd', borderRadius: '8px', border: '1px solid #ffeaa7' }}>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ffc107' }}>{stats.totalComplaints || 0}</div>
                  <div style={{ fontSize: '16px', color: '#666', marginTop: '8px' }}>Total Complaints</div>
                </div>
                <div style={{ textAlign: 'center', padding: '25px', backgroundColor: '#f8d7da', borderRadius: '8px', border: '1px solid #f5c6cb' }}>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#dc3545' }}>{stats.pendingComplaints || 0}</div>
                  <div style={{ fontSize: '16px', color: '#666', marginTop: '8px' }}>Pending Complaints</div>
                </div>
                <div style={{ textAlign: 'center', padding: '25px', backgroundColor: '#d4edda', borderRadius: '8px', border: '1px solid #c3e6cb' }}>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#28a745' }}>{stats.totalFees || 0}</div>
                  <div style={{ fontSize: '16px', color: '#666', marginTop: '8px' }}>Total Fees</div>
                </div>
              </div>

              {/* Recent Complaints */}
              <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#333', marginBottom: '20px' }}>Recent Complaints</h3>
                {stats.recentComplaints && stats.recentComplaints.length > 0 ? (
                  <div style={{ display: 'grid', gap: '15px' }}>
                    {stats.recentComplaints.map((complaint) => (
                      <div key={complaint._id} style={{ 
                        padding: '15px', 
                        border: '1px solid #dee2e6', 
                        borderRadius: '6px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div>
                          <strong>{complaint.title}</strong>
                          <p style={{ margin: '5px 0', color: '#666' }}>{complaint.description}</p>
                          <small style={{ color: '#6c757d' }}>
                            By: {complaint.student.name} • {new Date(complaint.createdAt).toLocaleDateString()}
                          </small>
                        </div>
                        <span style={{ 
                          padding: '4px 12px', 
                          backgroundColor: complaint.status === 'pending' ? '#ffc107' : complaint.status === 'in-progress' ? '#17a2b8' : '#28a745',
                          color: 'white',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}>
                          {complaint.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: '#6c757d', textAlign: 'center' }}>No recent complaints</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>Student Management</h2>
              
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa' }}>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Name</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Email</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Phone</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Course</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Year</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Room</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student._id}>
                        <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{student.name}</td>
                        <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{student.email}</td>
                        <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{student.phone || 'N/A'}</td>
                        <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{student.course || 'N/A'}</td>
                        <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{student.year || 'N/A'}</td>
                        <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6' }}>{student.room || 'Not Assigned'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {students.length === 0 && (
                <p style={{ textAlign: 'center', color: '#6c757d', marginTop: '20px' }}>No students found</p>
              )}
            </div>
          )}

          {activeTab === 'complaints' && (
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>Complaint Management</h2>
              
              <div style={{ display: 'grid', gap: '15px' }}>
                {complaints.map((complaint) => (
                  <div key={complaint._id} style={{ 
                    padding: '20px', 
                    border: '1px solid #dee2e6', 
                    borderRadius: '8px',
                    backgroundColor: '#f8f9fa'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                      <div>
                        <h4 style={{ margin: 0, color: '#333' }}>{complaint.title}</h4>
                        <p style={{ margin: '5px 0', color: '#666' }}>{complaint.description}</p>
                        <div style={{ fontSize: '14px', color: '#6c757d' }}>
                          <strong>Student:</strong> {complaint.student.name} ({complaint.student.email}) • 
                          <strong> Room:</strong> {complaint.room} • 
                          <strong> Category:</strong> {complaint.category} • 
                          <strong> Priority:</strong> {complaint.priority}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span style={{ 
                          padding: '4px 12px', 
                          backgroundColor: complaint.status === 'pending' ? '#ffc107' : complaint.status === 'in-progress' ? '#17a2b8' : '#28a745',
                          color: 'white',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}>
                          {complaint.status}
                        </span>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                      <button 
                        onClick={() => updateComplaintStatus(complaint._id, 'in-progress')}
                        disabled={complaint.status === 'in-progress' || complaint.status === 'resolved'}
                        style={{ 
                          padding: '6px 12px', 
                          backgroundColor: complaint.status === 'in-progress' ? '#6c757d' : '#17a2b8', 
                          color: 'white', 
                          border: 'none', 
                          borderRadius: '4px',
                          cursor: complaint.status === 'in-progress' ? 'not-allowed' : 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        Mark In Progress
                      </button>
                      <button 
                        onClick={() => updateComplaintStatus(complaint._id, 'resolved')}
                        disabled={complaint.status === 'resolved'}
                        style={{ 
                          padding: '6px 12px', 
                          backgroundColor: complaint.status === 'resolved' ? '#6c757d' : '#28a745', 
                          color: 'white', 
                          border: 'none', 
                          borderRadius: '4px',
                          cursor: complaint.status === 'resolved' ? 'not-allowed' : 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        Mark Resolved
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              {complaints.length === 0 && (
                <p style={{ textAlign: 'center', color: '#6c757d', marginTop: '20px' }}>No complaints found</p>
              )}
            </div>
          )}

          {activeTab === 'rooms' && (
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>Room Management</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {rooms.map((room) => (
                  <div key={room._id} style={{ 
                    padding: '20px', 
                    border: '1px solid #dee2e6', 
                    borderRadius: '8px',
                    backgroundColor: room.status === 'available' ? '#d4edda' : room.status === 'occupied' ? '#fff3cd' : '#f8d7da'
                  }}>
                    <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>Room {room.roomNo}</h4>
                    <div style={{ marginBottom: '10px' }}>
                      <p style={{ margin: '5px 0' }}><strong>Floor:</strong> {room.floor}</p>
                      <p style={{ margin: '5px 0' }}><strong>Capacity:</strong> {room.capacity}</p>
                      <p style={{ margin: '5px 0' }}><strong>Occupancy:</strong> {room.currentOccupancy}/{room.capacity}</p>
                      <p style={{ margin: '5px 0' }}><strong>Rent:</strong> ₹{room.rent}/month</p>
                      <p style={{ margin: '5px 0' }}><strong>Status:</strong> 
                        <span style={{ 
                          padding: '2px 8px', 
                          backgroundColor: room.status === 'available' ? '#28a745' : room.status === 'occupied' ? '#ffc107' : '#dc3545',
                          color: 'white',
                          borderRadius: '12px',
                          fontSize: '10px',
                          marginLeft: '8px'
                        }}>
                          {room.status}
                        </span>
                      </p>
                    </div>
                    
                    {room.students && room.students.length > 0 && (
                      <div style={{ marginTop: '15px' }}>
                        <strong>Occupants:</strong>
                        <ul style={{ margin: '5px 0', paddingLeft: '20px' }}>
                          {room.students.map((student) => (
                            <li key={student._id}>{student.name} ({student.course})</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              {rooms.length === 0 && (
                <p style={{ textAlign: 'center', color: '#6c757d', marginTop: '20px' }}>No rooms found</p>
              )}
            </div>
          )}

          {activeTab === 'fees' && (
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2 style={{ color: '#333', marginBottom: '20px' }}>Fee Management</h2>
              <p style={{ color: '#6c757d', textAlign: 'center' }}>Fee management features coming soon...</p>
              <div style={{ 
                padding: '40px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '8px',
                border: '2px dashed #dee2e6',
                textAlign: 'center'
              }}>
                <p>Create fee records, track payments, and generate reports</p>
                <button style={{ 
                  padding: '10px 20px', 
                  backgroundColor: '#007bff', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginTop: '15px'
                }}>
                  + Create Fee Record
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;