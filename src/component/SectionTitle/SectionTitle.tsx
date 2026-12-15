import React from 'react';
import './sectiontitle.css';

interface IProps {
  tag: string;
  title: string;
}

export default function SectionTitle({ tag, title }: IProps) {
  return (
    <div className="section-title">
      <p className="section-title-tagline">{tag}</p>
      <h2 className="section-title-text">{title}</h2>
    </div>
  );
}
