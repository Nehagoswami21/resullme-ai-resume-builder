import streamlit as st
import json
import base64
from gemini import GeminiResumeGenerator
from latex_engine import LaTeXEngine

# Page config
st.set_page_config(
    page_title="ResuLLMe - AI Resume Builder",
    page_icon="📄",
    layout="wide"
)

# Initialize components
@st.cache_resource
def init_components():
    return GeminiResumeGenerator(), LaTeXEngine()

def main():
    st.title("📄 ResuLLMe - AI Resume Builder")
    st.markdown("Generate ATS-optimized resumes using AI")
    
    gemini_gen, latex_engine = init_components()
    
    # Sidebar for personal details
    with st.sidebar:
        st.header("Personal Details")
        
        name = st.text_input("Full Name*", placeholder="John Doe")
        email = st.text_input("Email*", placeholder="john@example.com")
        phone = st.text_input("Phone*", placeholder="+1-234-567-8900")
        location = st.text_input("Location", placeholder="City, State")
        linkedin = st.text_input("LinkedIn", placeholder="linkedin.com/in/johndoe")
        
        st.subheader("Experience")
        experience = st.text_area("Work Experience", 
            placeholder="Job Title | Company | Duration\nKey achievements...", 
            height=100)
        
        st.subheader("Education")
        education = st.text_area("Education", 
            placeholder="Degree | University | Year", 
            height=80)
        
        st.subheader("Skills")
        skills = st.text_area("Skills", 
            placeholder="Python, JavaScript, React...", 
            height=60)
        
        st.subheader("Projects")
        projects = st.text_area("Projects", 
            placeholder="Project Name | Description | Technologies", 
            height=100)
    
    # Main content area
    col1, col2 = st.columns([1, 1])
    
    with col1:
        st.header("Job Description")
        job_description = st.text_area(
            "Paste the job description here*",
            height=300,
            placeholder="Paste the complete job description..."
        )
        
        if st.button("🚀 Generate Resume", type="primary", use_container_width=True):
            if not all([name, email, phone, job_description]):
                st.error("Please fill in all required fields (marked with *)")
                return
            
            # Prepare personal details
            personal_details = {
                "name": name,
                "email": email,
                "phone": phone,
                "location": location,
                "linkedin": linkedin,
                "experience": experience,
                "education": education,
                "skills": skills,
                "projects": projects
            }
            
            try:
                with st.spinner("Generating AI-optimized resume..."):
                    # Generate resume content using Gemini
                    resume_data = gemini_gen.generate_resume_content(
                        job_description, personal_details
                    )
                    
                    # Store in session state
                    st.session_state.resume_data = resume_data
                    st.session_state.personal_details = personal_details
                    
                st.success("Resume generated successfully!")
                
            except Exception as e:
                st.error(f"Error generating resume: {str(e)}")
    
    with col2:
        st.header("Resume Preview")
        
        if 'resume_data' in st.session_state:
            # Generate HTML preview
            try:
                html_preview = latex_engine.generate_preview_html(
                    st.session_state.resume_data,
                    st.session_state.personal_details
                )
                
                # Display preview with custom CSS
                st.markdown("""
                <style>
                .resume-preview {
                    font-family: 'Times New Roman', serif;
                    line-height: 1.4;
                    color: #333;
                }
                .resume-preview h1 {
                    color: #2c5aa0;
                    margin-bottom: 5px;
                }
                .resume-preview h2 {
                    color: #2c5aa0;
                    border-bottom: 1px solid #2c5aa0;
                    margin-top: 20px;
                    margin-bottom: 10px;
                }
                .resume-preview h3 {
                    margin-bottom: 5px;
                }
                </style>
                """, unsafe_allow_html=True)
                
                st.markdown(html_preview, unsafe_allow_html=True)
                
                # Download button
                if st.button("📥 Download PDF", use_container_width=True):
                    try:
                        with st.spinner("Generating PDF..."):
                            pdf_content = latex_engine.generate_pdf(
                                st.session_state.resume_data,
                                st.session_state.personal_details
                            )
                        
                        # Create download link
                        b64_pdf = base64.b64encode(pdf_content).decode()
                        href = f'<a href="data:application/pdf;base64,{b64_pdf}" download="resume.pdf">Download PDF</a>'
                        st.markdown(href, unsafe_allow_html=True)
                        st.success("PDF generated successfully!")
                        
                    except Exception as e:
                        st.error(f"PDF generation failed: {str(e)}")
                        st.info("Note: PDF generation requires LaTeX installation")
                
            except Exception as e:
                st.error(f"Preview generation failed: {str(e)}")
        else:
            st.info("Fill in the details and click 'Generate Resume' to see preview")

if __name__ == "__main__":
    main()