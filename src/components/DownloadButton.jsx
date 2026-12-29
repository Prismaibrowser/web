'use client';

import { useEffect, useState } from 'react';
import './DownloadButton.css';

const packages = [
  {
    id: 'windows',
    label: 'Windows',
    shortLabel: 'WIN',
    fileType: '.exe',
    href: 'https://github.com/Prismaibrowser/prismspace-pc/releases/download/v0.1.2/PrismSpace-Setup.exe',
  },
  {
    id: 'deb',
    label: 'Linux · deb',
    shortLabel: 'DEB',
    fileType: '.deb',
    href: 'https://github.com/Prismaibrowser/prismspace-pc/releases/download/v0.1.2/prismspace.deb',
  },
  {
    id: 'rpm',
    label: 'Linux · rpm',
    shortLabel: 'RPM',
    fileType: '.rpm',
    href: 'https://github.com/Prismaibrowser/prismspace-pc/releases/download/v0.1.2/prismspace.rpm',
  },
];

function detectPackage() {
  if (typeof navigator === 'undefined') return 'deb';
  return /Windows/i.test(navigator.userAgent) ? 'windows' : 'deb';
}

export default function DownloadButton({ compact = false, className = '' }) {
  const [selectedId, setSelectedId] = useState('deb');
  const [isDetected, setIsDetected] = useState(false);

  useEffect(() => {
    setSelectedId(detectPackage());
    setIsDetected(true);
  }, []);

  const selectedPackage = packages.find((item) => item.id === selectedId) ?? packages[1];

  return (
    <div className={`download-control ${compact ? 'download-control--compact' : ''} ${className}`}>
      <div className="download-control__topline">
        <span className="download-control__eyebrow">GET PRISMSPACE</span>
        {isDetected && <span className="download-control__detected">AUTO SELECTED</span>}
      </div>
      <div className="download-control__row">
        <div className="download-control__slider" role="group" aria-label="Choose a download package">
          {packages.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`download-control__option ${selectedId === item.id ? 'is-selected' : ''}`}
              onClick={() => setSelectedId(item.id)}
              aria-pressed={selectedId === item.id}
            >
              <span className="download-control__option-label">{compact ? item.shortLabel : item.label}</span>
              {!compact && <span className="download-control__option-type">{item.fileType}</span>}
            </button>
          ))}
        </div>
        <a
          className="download-control__button"
          href={selectedPackage.href}
          download
          aria-label={`Download PrismSpace for ${selectedPackage.label}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14" />
          </svg>
          <span>{compact ? 'DOWNLOAD' : `DOWNLOAD ${selectedPackage.fileType}`}</span>
        </a>
      </div>
    </div>
  );
}
