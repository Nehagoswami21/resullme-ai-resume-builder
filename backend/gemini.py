import google.generativeai as genai
import json
import os
from dotenv import load_dotenv

load_dotenv()

class GeminiResumeGenerator:
    def __init__(self):
        genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
        self.model = genai.GenerativeModel('gemini-pro')
    
    def generate_resume_content(self, job_description, personal_details):
        """Generate ATS-optimized resume content using Gemini API"""
        prompt = f"""
        Create an ATS-optimized resume based on the following:
        
        Job Description: {job_description}
        
        Personal Details: {json.dumps(personal_details, indent=2)}
        
        Generate a JSON response with the following structure:
        {{
            "summary": "Professional summary tailored to the job",
            "skills": ["skill1", "skill2", "skill3"],
            "experience": [
                {{
                    "title": "Job Title",
                    "company": "Company Name",
                    "duration": "Start - End",
                    "description": ["Achievement 1", "Achievement 2"]
                }}
            ],
            "education": [
                {{
                    "degree": "Degree Name",
                    "institution": "Institution Name",
                    "year": "Year"
                }}
            ],
            "projects": [
                {{
                    "name": "Project Name",
                    "description": "Project description with relevant keywords",
                    "technologies": ["tech1", "tech2"]
                }}
            ]
        }}
        
        Requirements:
        - Use keywords from the job description
        - Optimize for ATS scanning
        - Keep descriptions concise and impactful
        - Return only valid JSON
        """
        
        try:
            response = self.model.generate_content(prompt)
            # Extract JSON from response
            content = response.text.strip()
            if content.startswith('```json'):
                content = content[7:-3]
            elif content.startswith('```'):
                content = content[3:-3]
            
            return json.loads(content)
        except Exception as e:
            raise Exception(f"Error generating resume content: {str(e)}")