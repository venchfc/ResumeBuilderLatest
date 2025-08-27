
"use client";
import React, { useMemo, useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./ResumeHelper.css";

type Experience = {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
};

type Education = {
  school: string;
  program: string;
  startDate: string;
  endDate: string;
};

type Project = {
  name: string;
  description: string;
};

export default function ResumeHelper() {
  const [activeTab, setActiveTab] = useState<
    "Personal" | "Experience" | "Education" | "Skills" | "Projects"
  >("Personal");

  // Personal
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [summary, setSummary] = useState("");

  // Experience
  const [expDraft, setExpDraft] = useState<Experience>({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    description: "",
  });
  const [experiences, setExperiences] = useState<Experience[]>([]);

  // Education
  const [eduDraft, setEduDraft] = useState<Education>({
    school: "",
    program: "",
    startDate: "",
    endDate: "",
  });
  const [educations, setEducations] = useState<Education[]>([]);

  // Skills
  const [skillDraft, setSkillDraft] = useState("");
  const [skills, setSkills] = useState<string[]>([]);

  // Projects
  const [projDraft, setProjDraft] = useState<Project>({ name: "", description: "" });
  const [projects, setProjects] = useState<Project[]>([]);

  const previewRef = useRef<HTMLDivElement | null>(null);

  const canAddExperience = useMemo(
    () => !!(expDraft.company && expDraft.position && expDraft.startDate),
    [expDraft]
  );
  const canAddEducation = useMemo(
    () => !!(eduDraft.school && eduDraft.program && eduDraft.startDate),
    [eduDraft]
  );
  const canAddSkill = useMemo(() => skillDraft.trim().length > 0, [skillDraft]);
  const canAddProject = useMemo(() => !!projDraft.name.trim(), [projDraft]);

  const handleGeneratePDF = async () => {
    if (!previewRef.current) return;
    // Only capture the .resume-paper element for PDF
    const paper = previewRef.current.querySelector('.resume-paper');
    if (!paper) return;
    const canvas = await html2canvas(paper as HTMLElement, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ unit: "pt", format: "a4" });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Fit image ts A4 width, keep aspect ratio
    let imgWidth = pageWidth;
    let imgHeight = (canvas.height * imgWidth) / canvas.width;
    if (imgHeight > pageHeight) {
      imgHeight = pageHeight;
      imgWidth = (canvas.width * imgHeight) / canvas.height;
    }

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save(`${fullName || "resume"}.pdf`);
  };

  return (
    <div className="rh-root">
      <header className="rh-topbar">
        <div className="rh-brand">Resume Helper</div>
        <nav className="rh-tabs">
          {(["Personal", "Experience", "Education", "Skills", "Projects"] as const).map(
            (t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`rh-tab ${activeTab === t ? "active" : ""}`}
              >
                {t}
              </button>
            )
          )}
        </nav>
        <div className="rh-actions">
          <button className="rh-btn primary" onClick={handleGeneratePDF}>
            Generate PDF
          </button>
        </div>
      </header>

      <main className="rh-main">
        {/* LEFT column (forms) */}
        <section className="rh-left">
          {activeTab === "Personal" && (
            <div className="rh-card">
              <h3 className="rh-section-title">Personal</h3>

              <label className="rh-label">
                Full Name
                <input className="rh-input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </label>

              <label className="rh-label">
                Email
                <input className="rh-input" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>

              <label className="rh-label">
                Phone
                <input className="rh-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </label>

              <label className="rh-label">
                Location
                <input className="rh-input" value={location} onChange={(e) => setLocation(e.target.value)} />
              </label>

              <label className="rh-label">
                Summary
                <textarea className="rh-textarea" value={summary} onChange={(e) => setSummary(e.target.value)} />
              </label>

            </div>
          )}

          {activeTab === "Experience" && (
            <div className="rh-card">
              <h3 className="rh-section-title">Experience</h3>

              <label className="rh-label">
                Company
                <input className="rh-input" value={expDraft.company} onChange={(e) => setExpDraft({ ...expDraft, company: e.target.value })} />
              </label>

              <label className="rh-label">
                Position
                <input className="rh-input" value={expDraft.position} onChange={(e) => setExpDraft({ ...expDraft, position: e.target.value })} />
              </label>

              <div className="rh-grid-2">
                <label className="rh-label">
                  Start Date
                  <input type="month" className="rh-input" value={expDraft.startDate} onChange={(e) => setExpDraft({ ...expDraft, startDate: e.target.value })} />
                </label>
                <label className="rh-label">
                  End Date
                  <input type="month" className="rh-input" value={expDraft.endDate} onChange={(e) => setExpDraft({ ...expDraft, endDate: e.target.value })} />
                </label>
              </div>

              <label className="rh-label">
                Job Description
                <textarea className="rh-textarea" value={expDraft.description} onChange={(e) => setExpDraft({ ...expDraft, description: e.target.value })} />
              </label>

              <div className="rh-row space-between">
                <button
                  className="rh-btn"
                  disabled={!canAddExperience}
                  onClick={() => {
                    if (!canAddExperience) return;
                    setExperiences((prev) => [...prev, expDraft]);
                    setExpDraft({ company: "", position: "", startDate: "", endDate: "", description: "" });
                  }}
                >
                  Add Experience
                </button>
                <button className="rh-btn ghost" onClick={() => setExperiences([])} disabled={experiences.length === 0}>
                  Clear All
                </button>
              </div>

              {experiences.length > 0 && (
                <div className="rh-list">
                  {experiences.map((e, idx) => (
                    <div className="rh-list-item" key={idx}>
                      <div>
                        <div className="bold">{e.position} — {e.company}</div>
                        <div className="muted">{e.startDate || ""} — {e.endDate || "Present"}</div>
                      </div>
                      <div>
                        <button className="rh-btn ghost" onClick={() => setExperiences(experiences.filter((_, i) => i !== idx))}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {activeTab === "Education" && (
            <div className="rh-card">
              <h3 className="rh-section-title">Education</h3>

              <label className="rh-label">
                School
                <input className="rh-input" value={eduDraft.school} onChange={(e) => setEduDraft({ ...eduDraft, school: e.target.value })} />
              </label>

              <label className="rh-label">
                Program
                <input className="rh-input" value={eduDraft.program} onChange={(e) => setEduDraft({ ...eduDraft, program: e.target.value })} />
              </label>

              <div className="rh-grid-2">
                <label className="rh-label">
                  Start Date
                  <input type="month" className="rh-input" value={eduDraft.startDate} onChange={(e) => setEduDraft({ ...eduDraft, startDate: e.target.value })} />
                </label>
                <label className="rh-label">
                  End Date
                  <input type="month" className="rh-input" value={eduDraft.endDate} onChange={(e) => setEduDraft({ ...eduDraft, endDate: e.target.value })} />
                </label>
              </div>

              <div className="rh-row space-between">
                <button
                  className="rh-btn"
                  disabled={!canAddEducation}
                  onClick={() => {
                    if (!canAddEducation) return;
                    setEducations((prev) => [...prev, eduDraft]);
                    setEduDraft({ school: "", program: "", startDate: "", endDate: "" });
                  }}
                >
                  Add Education
                </button>
                <button className="rh-btn ghost" onClick={() => setEducations([])} disabled={educations.length === 0}>
                  Clear All
                </button>
              </div>

              {educations.length > 0 && (
                <div className="rh-list">
                  {educations.map((ed, idx) => (
                    <div className="rh-list-item" key={idx}>
                      <div>
                        <div className="bold">{ed.school}</div>
                        <div className="muted">{ed.program} • {ed.startDate} — {ed.endDate}</div>
                      </div>
                      <div>
                        <button className="rh-btn ghost" onClick={() => setEducations(educations.filter((_, i) => i !== idx))}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {activeTab === "Skills" && (
            <div className="rh-card">
              <h3 className="rh-section-title">Skills</h3>
              <div className="rh-inline">
                <input className="rh-input" value={skillDraft} onChange={(e) => setSkillDraft(e.target.value)} placeholder="e.g. React, SQL" />
                <button className="rh-btn" disabled={!canAddSkill} onClick={() => { if (!canAddSkill) return; setSkills((p) => [...p, skillDraft.trim()]); setSkillDraft(""); }}>Add Skill</button>
              </div>

              <div className="rh-skill-list">
                {skills.map((s, idx) => (
                  <span className="rh-skill" key={idx}>
                    {s}
                    <button className="rh-skill-del" onClick={() => setSkills(skills.filter((_, i) => i !== idx))}>×</button>
                  </span>
                ))}
              </div>

            </div>
          )}

          {activeTab === "Projects" && (
            <div className="rh-card">
              <h3 className="rh-section-title">Projects</h3>

              <label className="rh-label">
                Project Name
                <input className="rh-input" value={projDraft.name} onChange={(e) => setProjDraft({ ...projDraft, name: e.target.value })} />
              </label>

              <label className="rh-label">
                Description
                <textarea className="rh-textarea" value={projDraft.description} onChange={(e) => setProjDraft({ ...projDraft, description: e.target.value })} />
              </label>

              <div className="rh-row space-between">
                <button className="rh-btn" disabled={!canAddProject} onClick={() => { if (!canAddProject) return; setProjects((p) => [...p, projDraft]); setProjDraft({ name: "", description: "" }); }}>Add Project</button>
                <button className="rh-btn ghost" onClick={() => setProjects([])} disabled={projects.length === 0}>Clear All</button>
              </div>

              {projects.length > 0 && (
                <div className="rh-list">
                  {projects.map((p, idx) => (
                    <div className="rh-list-item" key={idx}>
                      <div>
                        <div className="bold">{p.name}</div>
                        <div className="muted">{p.description}</div>
                      </div>
                      <div>
                        <button className="rh-btn ghost" onClick={() => setProjects(projects.filter((_, i) => i !== idx))}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}
        </section>

        {/* RIGHT column (preview) */}
        <aside className="rh-right">
          <div className="rh-preview-header">SAMPLE PREVIEW</div>
          <div className="rh-preview" ref={previewRef}>
            <div className="resume-paper">
              <div className="rp-header">
                <div>
                  <div className="rp-name">{fullName || "Your Name"}</div>
                  <div className="rp-contact">{[email, phone, location].filter(Boolean).join(" • ")}</div>
                </div>
                <div className="rp-badge">Resume</div>
              </div>

              {summary && (
                <section className="rp-section">
                  <div className="rp-title">SUMMARY</div>
                  <div className="rp-body">{summary}</div>
                </section>
              )}

              {experiences.length > 0 && (
                <section className="rp-section">
                  <div className="rp-title">EXPERIENCE</div>
                  <div className="rp-list">
                    {experiences.map((e, idx) => (
                      <div className="rp-item" key={idx}>
                        <div className="rp-item-head">
                          <div className="bold">{e.position}</div>
                          <div className="rp-date">{e.startDate}{e.endDate ? ` — ${e.endDate}` : ""}</div>
                        </div>
                        <div className="muted">{e.company}</div>
                        {e.description && <div className="rp-body">{e.description}</div>}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {educations.length > 0 && (
                <section className="rp-section">
                  <div className="rp-title">EDUCATION</div>
                  <div className="rp-list">
                    {educations.map((ed, idx) => (
                      <div className="rp-item" key={idx}>
                        <div className="bold">{ed.school}</div>
                        <div className="rp-body">{ed.program} • {ed.startDate} — {ed.endDate}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {skills.length > 0 && (
                <section className="rp-section">
                  <div className="rp-title">SKILLS</div>
                  <div className="rp-skills">
                    {skills.map((s, i) => <span key={i} className="rp-skill">{s}</span>)}
                  </div>
                </section>
              )}

              {projects.length > 0 && (
                <section className="rp-section">
                  <div className="rp-title">PROJECTS</div>
                  <div className="rp-list">
                    {projects.map((p, idx) => (
                      <div className="rp-item" key={idx}>
                        <div className="bold">{p.name}</div>
                        <div className="rp-body">{p.description}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>

          <div className="rh-preview-footer">
            <button className="rh-btn primary" onClick={handleGeneratePDF}>Generate PDF</button>
          </div>
        </aside>
      </main>
    </div>
  );
}
