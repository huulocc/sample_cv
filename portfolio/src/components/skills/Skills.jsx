import React from 'react';
import "./Skills.css";
import Frontend from './Frontend';
import Backend from './Backend';

const Skills = () => {
  return (
    <section className="skills section" id="skills">
              <h1 className="section_title">Skills</h1>
              <h4 className="section_subtitle">My Technical level</h4>

              <div className="skills_container container grid">
                <Frontend />
                <Backend />
              </div>
    </section>   
  )
}

export default Skills;