import React from "react";
import SectionWrapper from "../SectionWrapper/SectionWrapper";
import { projects } from "../../data/resumeData";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <p className="section-label">Portfolio</p>
      <h2 className="section-title">Key Projects</h2>
      <p className="section-sub">
        Enterprise applications and independent products across banking, telecom, education and personal finance.
      </p>

      <div className={styles.grid}>
        {projects.map((project) => (
          <div key={project.name} className={styles.card}>
            <h3 className={styles.name}>{project.name}</h3>
            <p className={styles.desc}>{project.desc}</p>
            <div className={styles.stack}>
              {project.stack.map((tech) => (
                <span key={tech} className={styles.tag}>{tech}</span>
              ))}
            </div>
            {project.links?.length > 0 && (
              <div className={styles.links}>
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
