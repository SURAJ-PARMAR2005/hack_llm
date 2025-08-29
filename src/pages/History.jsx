import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './History.css';

const History = () => {
  const navigate = useNavigate();
  
  // Mock data for history
  const [historyItems] = useState([
    {
      id: 1,
      title: "Diabetes Management Q&A",
      date: "2024-01-15",
      summaryType: "both",
      qaText: "Patient asked about managing blood sugar levels and diet recommendations for type 2 diabetes."
    },
    {
      id: 2,
      title: "Hypertension Treatment Options",
      date: "2024-01-14",
      summaryType: "clinician",
      qaText: "Discussion about various antihypertensive medications and their side effects."
    },
    {
      id: 3,
      title: "Asthma Inhaler Usage",
      date: "2024-01-13",
      summaryType: "patient",
      qaText: "Patient education about proper inhaler technique and maintenance medications."
    },
    {
      id: 4,
      title: "Post-Surgery Recovery Guidelines",
      date: "2024-01-12",
      summaryType: "both",
      qaText: "Post-operative care instructions and wound management for abdominal surgery."
    }
  ]);

  const handleViewDetails = (item) => {
    // Navigate to results page with the history item data
    navigate('/results', {
      state: {
        qaText: item.qaText,
        summaryType: item.summaryType,
        patientSummary: `This is a patient-friendly summary of: ${item.title}. It explains the medical information in simple terms that patients and families can easily understand.`,
        clinicianSummary: `This is a technical, detailed summary of: ${item.title}. It includes medical terminology, diagnostic criteria, and treatment protocols for healthcare professionals.`
      }
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getSummaryTypeLabel = (type) => {
    switch(type) {
      case 'patient':
        return 'Patient-Friendly';
      case 'clinician':
        return 'Clinician-Focused';
      case 'both':
        return 'Both Summaries';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Summary History</h1>
          <p className="page-subtitle">
            View your previously generated medical summaries
          </p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          {historyItems.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <h3 style={{ color: 'var(--gray-600)', marginBottom: '1rem' }}>No summaries yet</h3>
              <p style={{ color: 'var(--gray-500)', marginBottom: '2rem' }}>
                Generate your first medical summary to see it here
              </p>
              <button 
                onClick={() => navigate('/summarize')}
                className="btn btn-primary"
              >
                Create Summary
              </button>
            </div>
          ) : (
            <div className="history-grid">
              {historyItems.map((item) => (
                <div key={item.id} className="history-card">
                  <div className="history-card-header">
                    <h3 className="history-card-title">{item.title}</h3>
                    <span className="history-card-date">{formatDate(item.date)}</span>
                  </div>
                  <div className="history-card-content">
                    <p className="history-card-text">{item.qaText}</p>
                    <div className="history-card-meta">
                      <span className="history-card-type">{getSummaryTypeLabel(item.summaryType)}</span>
                    </div>
                  </div>
                  <div className="history-card-actions">
                    <button 
                      onClick={() => handleViewDetails(item)}
                      className="btn btn-outline btn-small"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default History;
