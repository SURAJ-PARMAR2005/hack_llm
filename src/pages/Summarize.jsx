import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Summarize.css';

const Summarize = () => {
  const [qaText, setQaText] = useState('');
  const [summaryType, setSummaryType] = useState('both');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to results page with mock data
      navigate('/results', { 
        state: { 
          qaText, 
          summaryType,
          patientSummary: "This is a patient-friendly summary of the medical information. It explains the condition in simple terms that patients and families can easily understand.",
          clinicianSummary: "This is a technical, detailed summary for healthcare professionals. It includes medical terminology, diagnostic criteria, and treatment protocols."
        }
      });
    }, 2000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setQaText(event.target.result);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Generate Medical Summary</h1>
          <p className="page-subtitle">
            Paste your Q&A text or upload a file to get instant medical summaries
          </p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          <div className="card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="qaText" className="form-label">
                  Q&A Text
                </label>
                <textarea
                  id="qaText"
                  className="form-input form-textarea"
                  placeholder="Paste your medical Q&A text here..."
                  value={qaText}
                  onChange={(e) => setQaText(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">File Upload</label>
                <input
                  type="file"
                  accept=".txt,.doc,.docx,.pdf"
                  onChange={handleFileUpload}
                  className="form-input"
                />
                <small style={{ color: 'var(--gray-500)', marginTop: '0.5rem', display: 'block' }}>
                  Supported formats: TXT, DOC, DOCX, PDF
                </small>
              </div>

              <div className="form-group">
                <label className="form-label">Summary Type</label>
                <div className="form-radio-group">
                  <label className="form-radio">
                    <input
                      type="radio"
                      name="summaryType"
                      value="patient"
                      checked={summaryType === 'patient'}
                      onChange={(e) => setSummaryType(e.target.value)}
                    />
                    Patient-friendly only
                  </label>
                  <label className="form-radio">
                    <input
                      type="radio"
                      name="summaryType"
                      value="clinician"
                      checked={summaryType === 'clinician'}
                      onChange={(e) => setSummaryType(e.target.value)}
                    />
                    Clinician-focused only
                  </label>
                  <label className="form-radio">
                    <input
                      type="radio"
                      name="summaryType"
                      value="both"
                      checked={summaryType === 'both'}
                      onChange={(e) => setSummaryType(e.target.value)}
                    />
                    Both summaries
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-large"
                disabled={isLoading || !qaText.trim()}
                style={{ width: '100%' }}
              >
                {isLoading ? 'Generating Summary...' : 'Generate Summary'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summarize;
