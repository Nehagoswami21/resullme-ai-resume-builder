import axios from 'axios';

const API_BASE_URL = 'http://localhost:8501';

class ApiService {
  async generateResume(jobDescription, personalDetails) {
    try {
      const response = await axios.post(`${API_BASE_URL}/generate-resume`, {
        job_description: jobDescription,
        personal_details: personalDetails
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to generate resume');
    }
  }

  async downloadPDF(resumeData, personalDetails) {
    try {
      const response = await axios.post(`${API_BASE_URL}/generate-pdf`, {
        resume_data: resumeData,
        personal_details: personalDetails
      }, {
        responseType: 'blob'
      });
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'resume.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      throw new Error('Failed to download PDF');
    }
  }
}

export default new ApiService();