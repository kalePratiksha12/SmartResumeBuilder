import React from 'react';

export default function ResumePreview({ resume }) {
  if (!resume) return <div className="text-gray-500">Select a resume to preview</div>;

  let ai = resume.aiSuggestions || {};
  if (typeof ai === 'string') {
    try {
      ai = JSON.parse(ai);
    } catch (e) {
      ai = { summary: ai, bullets: [] };
    }
  }

  return (
    <div className="p-4">
      {resume.template === 'template2' ? (
        <div className="border p-4">
          <h2 className="text-xl font-bold">{resume.name}</h2>
          <div className="text-sm text-gray-600">
            {resume.email} • {resume.phone}
          </div>
          <hr className="my-2" />
          <h3 className="font-semibold">Profile</h3>
          <p>{ai.summary || resume.experience}</p>
          <h3 className="font-semibold mt-2">Skills</h3>
          <p>{resume.skills}</p>
          <h3 className="font-semibold mt-2">Education</h3>
          <p>{resume.education}</p>
        </div>
      ) : (
        <div className="p-4">
          <h2 className="text-2xl font-bold">{resume.name}</h2>
          <div className="mt-2">{ai.summary || resume.experience}</div>
          <div className="mt-3">
            <h4 className="font-semibold">Key achievements</h4>
            <ul className="list-disc ml-5">
              {(ai.bullets || []).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="mt-3">
            <h4 className="font-semibold">Education</h4>
            <p>{resume.education}</p>
          </div>
        </div>
      )}
    </div>
  );
}
