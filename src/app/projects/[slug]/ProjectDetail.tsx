'use client';

import Link from 'next/link';
import { Project } from '@/data/projects';
import { RepoStats } from '@/lib/github';

interface ProjectDetailProps {
  project: Project;
  repoStats: RepoStats;
}

export default function ProjectDetail({ project, repoStats }: ProjectDetailProps) {
  return (
    <div className="project-detail">
      {/* Project Hero */}
      <section className="project-hero">
        <div className="project-hero-grid">
          <div>
            <div className="project-hero-badge">{project.status}</div>
            <h1 className="project-hero-title">
              {project.title}<br /><span className="green">{project.subtitle}</span>
            </h1>
            <p className="project-hero-desc">{project.longDescription}</p>
            <div className="project-meta-grid">
              <div className="project-meta-item">
                <div className="project-meta-label">STATUS</div>
                <div className="project-meta-value">{project.status}</div>
              </div>
              <div className="project-meta-item">
                <div className="project-meta-label">LANGUAGE</div>
                <div className="project-meta-value">{repoStats.language || 'Python'}</div>
              </div>
              <div className="project-meta-item">
                <div className="project-meta-label">STARS</div>
                <div className="project-meta-value">{repoStats.stars.toLocaleString()}</div>
              </div>
              <div className="project-meta-item">
                <div className="project-meta-label">UPDATED</div>
                <div className="project-meta-value">{repoStats.lastUpdated}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: 'none' }}>
                VIEW ON GITHUB
              </a>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ fontSize: '8rem', opacity: '0.1', fontFamily: 'var(--font-display)', color: 'var(--green)', textShadow: 'var(--green-glow)' }}>
              {project.icon}
            </div>
          </div>
        </div>
      </section>

      {/* Project Content */}
      <div className="project-content">
        {/* Architecture */}
        {project.architecture && (
          <section className="project-section">
            <h2 className="project-section-title">ARCHITECTURE</h2>
            <pre className="architecture-diagram">{project.architecture}</pre>
          </section>
        )}

        {/* Specifications */}
        {project.specifications && (
          <section className="project-section">
            <h2 className="project-section-title">SPECIFICATIONS</h2>
            <table className="spec-table">
              <thead>
                <tr>
                  <th>PARAMETER</th>
                  <th>VALUE</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(project.specifications).map(([key, value]) => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* CLI Usage */}
        {project.cliUsage && (
          <section className="project-section">
            <h2 className="project-section-title">CLI USAGE</h2>
            <pre className="project-code">{project.cliUsage}</pre>
          </section>
        )}

        {/* Benchmarks */}
        {project.benchmarkData && (
          <section className="project-section">
            <h2 className="project-section-title">BENCHMARKS & VERIFICATION</h2>
            {Object.entries(project.benchmarkData).map(([section, data]) => {
              const isTable = Array.isArray(data[0]);
              const tableData = isTable ? (data as unknown as string[][]) : null;
              const listData = !isTable ? (data as unknown as string[]) : null;
              return (
                <div key={section} style={{ marginBottom: '1.5rem' }}>
                  <h3 style={{ color: 'var(--green)', fontFamily: 'var(--font-display)', fontSize: '0.85rem', marginBottom: '0.5rem', letterSpacing: '0.08em' }}>{section}</h3>
                  {isTable && tableData && (
                    <table className="spec-table">
                      <thead>
                        <tr>
                          {tableData[0].map((header, i) => (
                            <th key={i}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tableData.slice(1).map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {!isTable && listData && (
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {listData.map((item, i) => (
                        <li key={i} style={{ marginBottom: '0.3rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </section>
        )}
      </div>

      <Link href="/" className="btn-secondary" style={{ display: 'inline-block', marginTop: '2rem' }}>
        ← BACK TO PORTFOLIO
      </Link>
    </div>
  );
}