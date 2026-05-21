import React, { useState } from 'react';
import PersonalDetailsForm from '../components/PersonalDetailsForm';
import JobDescriptionForm from '../components/JobDescriptionForm';
import ResumePreview from '../components/ResumePreview';
import ApiService from '../services/api';

const ResumeBuilder = () => {
  const [personalDetails, setPersonalDetails] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    experience: '',
    education: '',
    skills: '',
    projects: ''
  });

  const [jobDescription, setJobDescription] = useState('');
  const [resumeData, setResumeData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleGenerate = async () => {
    // Validate required fields
    if (!personalDetails.name || !personalDetails.email || !personalDetails.phone || !jobDescription) {
      setError('Please fill in all required fields (marked with *)');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const data = await ApiService.generateResume(jobDescription, personalDetails);
      setResumeData(data);
      setSuccess('Resume generated successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!resumeData) return;

    setIsDownloading(true);
    setError('');

    try {
      await ApiService.downloadPDF(resumeData, personalDetails);
      setSuccess('PDF downloaded successfully!');
    } catch (err) {
      setError('PDF generation failed. Note: PDF generation requires LaTeX installation on the backend.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-gray-900">
            📄 ResuLLMe - AI Resume Builder
          </h1>
          <p className="text-gray-600 mt-1">Generate ATS-optimized resumes using AI</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alert Messages */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
            {error}
          </div>
        )}
        
        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Personal Details */}
          <div className="lg:col-span-1">
            <PersonalDetailsForm
              personalDetails={personalDetails}
              setPersonalDetails={setPersonalDetails}
            />
          </div>

          {/* Middle Column - Job Description */}
          <div className="lg:col-span-1">
            <JobDescriptionForm
              jobDescription={jobDescription}
              setJobDescription={setJobDescription}
              onGenerate={handleGenerate}
              isLoading={isLoading}
            />
          </div>

          {/* Right Column - Resume Preview */}
          <div className="lg:col-span-1">
            <ResumePreview
              resumeData={resumeData}
              personalDetails={personalDetails}
              onDownload={handleDownload}
              isDownloading={isDownloading}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-gray-500 text-sm">
            ResuLLMe - AI-Powered Resume Builder
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ResumeBuilder;