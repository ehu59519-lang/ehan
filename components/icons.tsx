import React from 'react';

export const EngineIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
  </svg>
);

export const OilIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.014A8.003 8.003 0 0117.657 18.657z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1014.12 11.88l-4.242 4.242z" />
  </svg>
);

export const PaintIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4H7zm0 0L11 21m0 0h2.5m2.5 0h.093c.638 0 1.155-.517 1.155-1.155v-4.829c0-.638-.517-1.155-1.155-1.155H12m0 0h-1.093m0 0v-4.829c0-.638.517-1.155 1.155-1.155H12m0 0h2.5m2.5 0h.093c.638 0 1.155-.517 1.155-1.155V5.155c0-.638-.517-1.155-1.155-1.155H12m0 0h-1.093m0 0v-2.286c0-.638.517-1.155 1.155-1.155H12m0 0h2.5" />
  </svg>
);

export const ToolsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 14l-2-2m2 2l2-2m-2 2v2m0-10l2-2m-2 2l-2-2m12 12l-2-2m2 2l2-2m-2 2v2m0-10l2-2m-2 2l-2-2M3 10v10a1 1 0 001 1h10a1 1 0 001-1V10M3 10l6-6m0 0l6 6m-6-6v10" />
  </svg>
);

export const AppleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.1,11.43a2.91,2.91,0,0,1-1.32-.32,3.33,3.33,0,0,0-2.45,1.1,3.45,3.45,0,0,0-1.2,2.37,3.3,3.3,0,0,0,1,2.45,3.23,3.23,0,0,0,2.33,1,2.83,2.83,0,0,1,.27,1.69,3.36,3.36,0,0,1-1.35,1.86,4.59,4.59,0,0,1-3.6,1.2,4.89,4.89,0,0,1-3.32-1.46,1,1,0,0,1-.21-1.41,1,1,0,0,1,1.41-.22,2.87,2.87,0,0,0,2.12.87,2.5,2.5,0,0,0,2.34-1.34,3.2,3.2,0,0,0-1.54-3.48,3.39,3.39,0,0,1-2-2.88,3.33,3.33,0,0,1,1.48-2.68,3.48,3.48,0,0,1,2.92-.37,5.1,5.1,0,0,1,2.23,1.93,1,1,0,0,1-1.63.85,3,3,0,0,0-1.57-1.11,1.48,1.48,0,0,0-1.11.13,1.3,1.3,0,0,0-.73,1.13,1.53,1.53,0,0,0,.53,1.14,1.4,1.4,0,0,0,1.06.41,1.25,1.25,0,0,0,1.07-.48,3,3,0,0,1,2.13-1.19,1.05,1.05,0,0,1,.3,0Zm-5.32-7.23a4.41,4.41,0,0,1,2-3.23,1,1,0,1,1,1.1,1.65,2.73,2.73,0,0,0-1.15,2,2.51,2.51,0,0,0,.88,1.82,1,1,0,1,1-1.2,1.6A4.57,4.57,0,0,1,13.78,4.2Z" />
  </svg>
);

export const GooglePlayIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="m20.57,11.45-3.81-2.19-2-2.1C14,6.4,13.12,6,12.18,6H12c-.2,0-1.83.18-1.83.18L4.1,10.15c-1.37.79-1.37,2.91,0,3.7l6.07,3.97,1.83-1.83,1.83-1.83-1.83-1.05-3.81-2.2v-2.19l3.81,2.19Zm-1.83,1.05,1.83,1.05-1.83,1.05-3.81,2.2v-4.38Z" />
  </svg>
);

export const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

export const LocationIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);