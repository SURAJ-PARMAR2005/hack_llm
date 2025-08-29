import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Results.css';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  
  // Get data from navigation state or use default values
  const {
    qaText = "Sample Q&A text for demonstration purposes.",
    summaryType = 'both',
    patientSummary = "This is a patient-friendly summary of the medical information. It explains the condition in simple terms that patients and families can easily understand.",
    clinicianSummary = "This is a technical, detailed summary for healthcare professionals. It includes medical terminology, diagnostic criteria, and treatment protocols."
  } = location.state || {};

  const handleNewSummary = () => {
    navigate('/summarize');
  };

  const toggleAccordion = () => {
    setIsAccordionOpen(!isAccordionOpen);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Your Medical Summary</h1>
          <p className="page-subtitle">
            Generated summaries based on your input
          </p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          <div className="results-container">
            {(summaryType === 'patient' || summaryType === 'both') && (
              <div className="results-card patient">
                <h2 className="results-title patient">
                  <span>👥</span>
                  Patient-Friendly Summary
                </h2>
                <div className="card-content">
                  <p>{patientSummary}</p>
                </div>
              </div>
            )}

            {(summaryType === 'clinician' || summaryType === 'both') && (
              <div className="results-card clinician">
                <h2 className="results-title clinician">
                  <span>👨‍⚕️</span>
                  Clinician-Focused Summary
                </h2>
                <div className="card-content">
                  <p>{clinicianSummary}</p>
                </div>
              </div>
            )}
          </div>

          <div className="accordion">
            <div className="accordion-header" onClick={toggleAccordion}>
              <span className="accordion-title">View Original Q&A (Provenance)</span>
              <span className={`accordion-icon ${isAccordionOpen ? 'open' : ''}`}>
                ▼
              </span>
            </div>
            {isAccordionOpen && (
              <div className="accordion-content">
                <p style={{ whiteSpace: 'pre-wrap' }}>{qaText}</p>
              </div>
            )}
          </div>

          <div className="disclaimer">
            <span className="disclaimer-icon">⚠</span>
            <span className="disclaimer-text">
              This is not medical advice. Please consult a doctor.
            </span>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button onClick={handleNewSummary} className="btn btn-primary btn-large">
              Generate New Summary
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
