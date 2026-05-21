import React from 'react';

const ResumePreview = ({ resumeData, personalDetails, onDownload, isDownloading }) => {
  if (!resumeData) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Resume Preview</h2>
        <div className="text-center text-gray-500 py-12">
          <p>Fill in the details and click 'Generate Resume' to see preview</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Resume Preview</h2>
        <button
          onClick={onDownload}
          disabled={isDownloading}
          className={`px-4 py-2 rounded-md font-medium text-white transition-colors ${
            isDownloading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500'
          }`}
        >
          {isDownloading ? 'Generating PDF...' : '📥 Download PDF'}
        </button>
      </div>

      <div className="border border-gray-200 rounded-lg p-6 bg-gray-50 max-h-96 overflow-y-auto">
        <div className="resume-preview font-serif text-sm leading-relaxed">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-blue-800 mb-2">{personalDetails.name}</h1>
            <p className="text-gray-600">
              {personalDetails.email} • {personalDetails.phone}
              {personalDetails.location && ` • ${personalDetails.location}`}
            </p>
            {personalDetails.linkedin && (
              <p className="text-blue-600 mt-1">LinkedIn: {personalDetails.linkedin}</p>
            )}
          </div>

          {/* Professional Summary */}
          {resumeData.summary && (
            <div className="mb-6">
              <h2 className="text-lg font-bold text-blue-800 border-b border-blue-800 mb-2">
                Professional Summary
              </h2>
              <p className="text-gray-700">{resumeData.summary}</p>
            </div>
          )}

          {/* Skills */}
          {resumeData.skills && resumeData.skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-bold text-blue-800 border-b border-blue-800 mb-2">
                Technical Skills
              </h2>
              <ul className="list-disc list-inside text-gray-700">
                {resumeData.skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Experience */}
          {resumeData.experience && resumeData.experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-bold text-blue-800 border-b border-blue-800 mb-2">
                Professional Experience
              </h2>
              {resumeData.experience.map((exp, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-bold text-gray-800">{exp.title} - {exp.company}</h3>
                  <p className="text-gray-600 italic mb-2">{exp.duration}</p>
                  <ul className="list-disc list-inside text-gray-700">
                    {exp.description.map((desc, descIndex) => (
                      <li key={descIndex}>{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {resumeData.education && resumeData.education.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-bold text-blue-800 border-b border-blue-800 mb-2">
                Education
              </h2>
              {resumeData.education.map((edu, index) => (
                <div key={index} className="mb-2">
                  <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                  <p className="text-gray-600">{edu.institution} - {edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {resumeData.projects && resumeData.projects.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-bold text-blue-800 border-b border-blue-800 mb-2">
                Projects
              </h2>
              {resumeData.projects.map((project, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-bold text-gray-800">{project.name}</h3>
                  <p className="text-gray-700 mb-1">{project.description}</p>
                  <p className="text-gray-600">
                    <strong>Technologies:</strong> {project.technologies.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;