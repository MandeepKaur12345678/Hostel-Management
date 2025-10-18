import React from 'react';

const ComplaintList = ({ complaints, loading }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffc107';
      case 'in-progress': return '#17a2b8';
      case 'resolved': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#dc3545';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'in-progress': return 'In Progress';
      case 'resolved': return 'Resolved';
      default: return status;
    }
  };

  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading complaints...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ color: '#333', margin: 0 }}>My Complaints</h3>
        <span style={{ color: '#666' }}>Total: {complaints.length}</span>
      </div>

      {complaints.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          backgroundColor: '#f8f9fa', 
          borderRadius: '8px',
          border: '2px dashed #dee2e6'
        }}>
          <p style={{ color: '#6c757d', fontSize: '18px', margin: 0 }}>No complaints submitted yet.</p>
          <p style={{ color: '#6c757d', marginTop: '10px' }}>Submit your first complaint using the form above.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {complaints.map((complaint) => (
            <div 
              key={complaint._id}
              style={{ 
                backgroundColor: '#fff', 
                padding: '20px', 
                borderRadius: '8px', 
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                borderLeft: `4px solid ${getStatusColor(complaint.status)}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <h4 style={{ margin: 0, color: '#333' }}>{complaint.title}</h4>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span 
                    style={{ 
                      padding: '4px 12px', 
                      backgroundColor: getPriorityColor(complaint.priority),
                      color: 'white',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                  >
                    {complaint.priority}
                  </span>
                  <span 
                    style={{ 
                      padding: '4px 12px', 
                      backgroundColor: getStatusColor(complaint.status),
                      color: 'white',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                  >
                    {getStatusText(complaint.status)}
                  </span>
                </div>
              </div>

              <p style={{ color: '#666', marginBottom: '10px' }}>{complaint.description}</p>
              
              <div style={{ display: 'flex', gap: '15px', fontSize: '14px', color: '#6c757d' }}>
                <span><strong>Category:</strong> {complaint.category}</span>
                <span><strong>Room:</strong> {complaint.room || 'Not specified'}</span>
                <span><strong>Submitted:</strong> {new Date(complaint.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintList;