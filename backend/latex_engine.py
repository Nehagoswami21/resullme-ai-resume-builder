import os
import subprocess
import tempfile
from jinja2 import Environment, FileSystemLoader
import json

class LaTeXEngine:
    def __init__(self):
        self.template_dir = os.path.join(os.path.dirname(__file__), 'templates')
        self.env = Environment(loader=FileSystemLoader(self.template_dir))
    
    def generate_pdf(self, resume_data, personal_details):
        """Generate PDF from resume data using LaTeX"""
        try:
            # Load template
            template = self.env.get_template('resume.tex.j2')
            
            # Combine data
            template_data = {
                **personal_details,
                **resume_data
            }
            
            # Render LaTeX content
            latex_content = template.render(template_data)
            
            # Create temporary directory
            with tempfile.TemporaryDirectory() as temp_dir:
                tex_file = os.path.join(temp_dir, 'resume.tex')
                pdf_file = os.path.join(temp_dir, 'resume.pdf')
                
                # Write LaTeX file
                with open(tex_file, 'w', encoding='utf-8') as f:
                    f.write(latex_content)
                
                # Compile LaTeX to PDF
                result = subprocess.run([
                    'pdflatex', '-interaction=nonstopmode', 
                    '-output-directory', temp_dir, tex_file
                ], capture_output=True, text=True)
                
                if result.returncode != 0:
                    raise Exception(f"LaTeX compilation failed: {result.stderr}")
                
                # Read PDF content
                with open(pdf_file, 'rb') as f:
                    pdf_content = f.read()
                
                return pdf_content
                
        except Exception as e:
            raise Exception(f"PDF generation failed: {str(e)}")
    
    def generate_preview_html(self, resume_data, personal_details):
        """Generate HTML preview of resume"""
        template_data = {**personal_details, **resume_data}
        
        html_template = """
        <div class="resume-preview">
            <h1>{{ name }}</h1>
            <p>{{ email }} | {{ phone }}</p>
            
            <h2>Professional Summary</h2>
            <p>{{ summary }}</p>
            
            <h2>Skills</h2>
            <ul>
            {% for skill in skills %}
                <li>{{ skill }}</li>
            {% endfor %}
            </ul>
            
            <h2>Experience</h2>
            {% for exp in experience %}
            <div>
                <h3>{{ exp.title }} - {{ exp.company }}</h3>
                <p>{{ exp.duration }}</p>
                <ul>
                {% for desc in exp.description %}
                    <li>{{ desc }}</li>
                {% endfor %}
                </ul>
            </div>
            {% endfor %}
            
            <h2>Education</h2>
            {% for edu in education %}
            <div>
                <h3>{{ edu.degree }}</h3>
                <p>{{ edu.institution }} - {{ edu.year }}</p>
            </div>
            {% endfor %}
            
            <h2>Projects</h2>
            {% for project in projects %}
            <div>
                <h3>{{ project.name }}</h3>
                <p>{{ project.description }}</p>
                <p>Technologies: {{ project.technologies | join(', ') }}</p>
            </div>
            {% endfor %}
        </div>
        """
        
        template = Environment().from_string(html_template)
        return template.render(template_data)