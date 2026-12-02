import React from 'react';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  LineChart,
  Mail,
  Terminal,
} from 'lucide-react';

/**
 * Renders crisp official-style SVG icons for programming languages,
 * frameworks, tools, and social platforms, with Lucide fallbacks.
 */
export function TechIcon({ iconKey, className = 'w-5 h-5' }) {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8l.01 1.9h3.9v.6H6.5S4 6 4 9.7s2.2 3.6 2.2 3.6h1.3v-1.7s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2Zm-2 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
            fill="currentColor"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8l-.01-1.9H12v-.6h5.5S20 18 20 14.3s-2.2-3.6-2.2-3.6h-1.3v1.7s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.3S8 22 12.1 22Zm2-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z"
            fill="#C45A3B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 17.5c-2 .6 1.2 1.8 4.2 1.6 2.4-.2 3.8-.7 4.4-1.1m-7.5-2.3c-1.4.4.8 1.4 3.4 1.2 2.1-.1 3.3-.6 3.7-.9M12.4 3c1.3 1.4-1.2 2.9-.2 4.6.6 1 2.2 1.6 1 3.4M15.2 4.2c.8 1-.7 2-.1 3.1.4.7 1.4 1.1.7 2.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M6.5 14h9.8c1.1 0 2 .6 2 1.4 0 .8-.9 1.4-2 1.4h-1"
            stroke="#C45A3B"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M6 20.5c3.5.7 8.5.7 12 0"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20 7.1v9.8l-8 4.6-8-4.6V7.1l8-4.6Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M14.8 9.2A4 4 0 1 0 14.8 14.8"
            stroke="#C45A3B"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 3h15l-1.4 15.6L12 21l-6.1-2.4L4.5 3Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8 7.5h8l-.3 3H8.3l.3 3.2h6.8l-.4 3.6-3 .9-3-.9-.2-1.8"
            stroke="#C45A3B"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 3h15l-1.4 15.6L12 21l-6.1-2.4L4.5 3Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8 7.5h8l-.5 3.2H9.2l-.2 2.8h6.2l-.4 3.5-2.8.8-2.8-.8-.2-1.6"
            stroke="#C45A3B"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M10.5 11v5.2a1.8 1.8 0 0 1-3.3 1"
            stroke="#C45A3B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M17.2 12.2c-.4-.7-1.1-1-1.9-1-1 0-1.8.6-1.8 1.5 0 2 3.9 1.2 3.9 3.3 0 1-.8 1.7-2 1.7-1 0-1.8-.4-2.2-1.1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#C45A3B" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'ai':
      return <BrainCircuit className={className} strokeWidth={1.75} aria-hidden="true" />;

    case 'ml':
      return <Cpu className={className} strokeWidth={1.75} aria-hidden="true" />;

    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 15.5v-7l7 7v-7"
            stroke="#C45A3B"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pandas':
      return <Database className={className} strokeWidth={1.75} aria-hidden="true" />;

    case 'matplotlib':
      return <LineChart className={className} strokeWidth={1.75} aria-hidden="true" />;

    case 'git':
      return <GitBranch className={className} strokeWidth={1.75} aria-hidden="true" />;

    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      );

    case 'vscode':
      return <FileCode2 className={className} strokeWidth={1.75} aria-hidden="true" />;

    case 'aws':
      return <Cloud className={className} strokeWidth={1.75} aria-hidden="true" />;

    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
        </svg>
      );

    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
        </svg>
      );

    case 'email':
      return <Mail className={className} strokeWidth={1.85} aria-hidden="true" />;

    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 6.5 12 12.3l8-5.8" stroke="#EA4335" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 7v11" stroke="#34A853" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20 7v11" stroke="#4285F4" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M4 18h16" stroke="#FBBC04" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    default:
      return <Code2 className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function SkillCategoryIcon({ category, className = 'w-5 h-5' }) {
  switch (category) {
    case 'Programming':
      return <Code2 className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Frontend Development':
      return <FileCode2 className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'AI & Machine Learning':
      return <BrainCircuit className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Tools & Technologies':
      return <Terminal className={className} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Code2 className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
