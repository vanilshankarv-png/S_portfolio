import { useState } from 'react';
import { skills } from '../data';

export default function Skills() {
  const groups = Object.keys(skills);
  const [active, setActive] = useState(groups[0]);

  return (
    <div className="skills-widget">
      <div className="skill-categories" aria-label="Skill categories">
        {groups.map((group) => (
          <button
            key={group}
            type="button"
            className="skill-category"
            aria-pressed={group === active}
            onClick={() => setActive(group)}
          >
            {group}
          </button>
        ))}
      </div>
      <ul className="skill-list" aria-live="polite" aria-label={`${active} skills`}>
        {skills[active].map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </div>
  );
}
