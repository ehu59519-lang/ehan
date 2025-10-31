import React, { useState } from 'react';
import { EngineIcon, OilIcon, PaintIcon, ToolsIcon, AppleIcon, GooglePlayIcon, PhoneIcon, LocationIcon, DownloadIcon } from './components/icons';

// Add JSZip to the window interface for TypeScript
declare global {
  interface Window {
    JSZip: any;
  }
}

const services = [
  {
    name: 'Engine Oil Change',
    description: 'Quick and efficient engine oil change to keep your car running smoothly.',
    icon: OilIcon,
  },
  {
    name: 'Engine Change',
    description: 'Complete engine replacement and diagnostics by our expert mechanics.',
    icon: EngineIcon,
  },
  {
    name: 'Denting & Painting',
    description: 'High-quality denting and painting services to restore your car\'s look.',
    icon: PaintIcon,
  },
  {
    name: 'Other Services',
    description: 'We offer a wide range of other mechanical and electrical services.',
    icon: ToolsIcon,
  },
];

// Header Component
const Header: React.FC = () => (
  <header className="bg-gray-900 bg-opacity-80 backdrop-blur-md sticky top-0 z-50">
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl md:text-3xl font-bold text-amber-400">
        Ms Sujan Auto Mobiles
      </h1>
      <a href="tel:01715057470" className="hidden md:flex items-center space-x-2 text-lg font-semibold bg-amber-400 text-gray-900 px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors">
        <PhoneIcon className="h-5 w-5" />
        <span>01715057470</span>
      </a>
    </div>
  </header>
);

// Hero Section Component
const Hero: React.FC = () => (
  <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/1920/1080?car,workshop')` }}>
    <div className="absolute inset-0 bg-black opacity-60"></div>
    <div className="relative z-10 px-4">
      <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
        Your Trusted Car Workshop
      </h2>
      <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
        Providing top-notch automobile services with precision and care.
      </p>
      <a href="#contact" className="bg-amber-400 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-amber-500 transition-colors duration-300">
        Ask a Question
      </a>
    </div>
  </section>
);

// Service Card Component
interface ServiceCardProps {
  name: string;
  description: string;
  icon: React.ElementType;
}
const ServiceCard: React.FC<ServiceCardProps> = ({ name, description, icon: Icon }) => (
  <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-amber-400/20 transform hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
    <div className="bg-gray-700 p-4 rounded-full mb-6">
      <Icon className="h-10 w-10 text-amber-400" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-3">{name}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

// Services Section Component
const Services: React.FC = () => (
  <section id="services" className="py-20 bg-gray-900">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-white">Our Packages</h2>
        <p className="text-gray-400 mt-2">Professional services for all your car needs.</p>
        <div className="mt-4 h-1 w-24 bg-amber-400 mx-auto rounded"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service) => (
          <ServiceCard key={service.name} {...service} />
        ))}
      </div>
    </div>
  </section>
);

// Contact Form Section Component
const ContactForm: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setName('');
        setEmail('');
        setMessage('');
    };

    return (
      <section id="contact" className="py-20 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-white">Have a Question?</h2>
            <p className="text-gray-400 mt-2">Fill out the form below and we'll get in touch.</p>
            <div className="mt-4 h-1 w-24 bg-amber-400 mx-auto rounded"></div>
          </div>
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                    <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:ring-amber-400 focus:border-amber-400" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:ring-amber-400 focus:border-amber-400" />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300">Your Question</label>
                    <textarea id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:ring-amber-400 focus:border-amber-400"></textarea>
                </div>
                <div className="text-center">
                    <button type="submit" className="w-full md:w-auto bg-amber-400 text-gray-900 font-bold py-3 px-12 rounded-lg text-lg hover:bg-amber-500 transition-colors duration-300">
                        Send Message
                    </button>
                </div>
            </form>
          </div>
        </div>
      </section>
    );
};


// App Download Section Component
const AppDownload: React.FC = () => (
    <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-extrabold text-white">Download Our App</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">Get exclusive offers, book appointments, and track your service history right from your phone.</p>
            <div className="mt-8 flex justify-center items-center gap-4 flex-wrap">
                <a href="#" className="flex items-center justify-center gap-3 bg-white text-gray-900 font-semibold py-3 px-6 rounded-lg transition-transform hover:scale-105">
                    <AppleIcon className="h-7 w-7" />
                    <div>
                        <p className="text-xs">Download on the</p>
                        <p className="text-lg -mt-1">App Store</p>
                    </div>
                </a>
                <a href="#" className="flex items-center justify-center gap-3 bg-white text-gray-900 font-semibold py-3 px-6 rounded-lg transition-transform hover:scale-105">
                    <GooglePlayIcon className="h-7 w-7" />
                    <div>
                        <p className="text-xs">GET IT ON</p>
                        <p className="text-lg -mt-1">Google Play</p>
                    </div>
                </a>
            </div>
        </div>
    </section>
);

// Store file contents as strings for zipping
const fileContents = {
    'index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ms Sujan Auto Mobiles</title>
    <script src="https://cdn.tailwindcss.com"><\/script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"><\/script>
    <style>
      /* For custom scrollbar aesthetics */
      ::-webkit-scrollbar {
        width: 8px;
      }
      ::-webkit-scrollbar-track {
        background: #1a202c; /* dark-900 */
      }
      ::-webkit-scrollbar-thumb {
        background: #4a5568; /* gray-700 */
        border-radius: 4px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: #718096; /* gray-600 */
      }
    <\/style>
  <script type="importmap">
{
  "imports": {
    "react/": "https://aistudiocdn.com/react@^19.2.0/",
    "react": "https://aistudiocdn.com/react@^19.2.0",
    "react-dom/": "https://aistudiocdn.com/react-dom@^19.2.0/"
  }
}
<\/script>
</head>
  <body class="bg-gray-900 text-white">
    <div id="root"></div>
    <script type="module" src="/index.tsx"><\/script>
  </body>
</html>`,
    'index.tsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
    'metadata.json': `{
  "name": "Ms Sujan Auto Mobiles",
  "description": "A comprehensive website for Ms Sujan Auto Mobiles, a car workshop offering services like engine oil change, engine replacement, denting, painting, and more. Located at Motijheel, Culvert Road.",
  "requestFramePermissions": []
}`,
    'components/icons.tsx': `import React from 'react';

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
);`,
    'App.tsx': `// The content of App.tsx is self-referenced here. 
// It will contain the version of the file before this download functionality was added.
// This is a known limitation of this approach.
import React, { useState } from 'react';
import { EngineIcon, OilIcon, PaintIcon, ToolsIcon, AppleIcon, GooglePlayIcon, PhoneIcon, LocationIcon } from './components/icons';

const services = [
  {
    name: 'Engine Oil Change',
    description: 'Quick and efficient engine oil change to keep your car running smoothly.',
    icon: OilIcon,
  },
  {
    name: 'Engine Change',
    description: 'Complete engine replacement and diagnostics by our expert mechanics.',
    icon: EngineIcon,
  },
  {
    name: 'Denting & Painting',
    description: 'High-quality denting and painting services to restore your car\\'s look.',
    icon: PaintIcon,
  },
  {
    name: 'Other Services',
    description: 'We offer a wide range of other mechanical and electrical services.',
    icon: ToolsIcon,
  },
];

// Header Component
const Header: React.FC = () => (
  <header className="bg-gray-900 bg-opacity-80 backdrop-blur-md sticky top-0 z-50">
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl md:text-3xl font-bold text-amber-400">
        Ms Sujan Auto Mobiles
      </h1>
      <a href="tel:01715057470" className="hidden md:flex items-center space-x-2 text-lg font-semibold bg-amber-400 text-gray-900 px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors">
        <PhoneIcon className="h-5 w-5" />
        <span>01715057470</span>
      </a>
    </div>
  </header>
);

// Hero Section Component
const Hero: React.FC = () => (
  <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: \`url('https://picsum.photos/1920/1080?car,workshop')\` }}>
    <div className="absolute inset-0 bg-black opacity-60"></div>
    <div className="relative z-10 px-4">
      <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
        Your Trusted Car Workshop
      </h2>
      <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
        Providing top-notch automobile services with precision and care.
      </p>
      <a href="#contact" className="bg-amber-400 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-amber-500 transition-colors duration-300">
        Ask a Question
      </a>
    </div>
  </section>
);

// Service Card Component
interface ServiceCardProps {
  name: string;
  description: string;
  icon: React.ElementType;
}
const ServiceCard: React.FC<ServiceCardProps> = ({ name, description, icon: Icon }) => (
  <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-amber-400/20 transform hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
    <div className="bg-gray-700 p-4 rounded-full mb-6">
      <Icon className="h-10 w-10 text-amber-400" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-3">{name}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

// Services Section Component
const Services: React.FC = () => (
  <section id="services" className="py-20 bg-gray-900">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-white">Our Packages</h2>
        <p className="text-gray-400 mt-2">Professional services for all your car needs.</p>
        <div className="mt-4 h-1 w-24 bg-amber-400 mx-auto rounded"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service) => (
          <ServiceCard key={service.name} {...service} />
        ))}
      </div>
    </div>
  </section>
);

// Contact Form Section Component
const ContactForm: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setName('');
        setEmail('');
        setMessage('');
    };

    return (
      <section id="contact" className="py-20 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-white">Have a Question?</h2>
            <p className="text-gray-400 mt-2">Fill out the form below and we'll get in touch.</p>
            <div className="mt-4 h-1 w-24 bg-amber-400 mx-auto rounded"></div>
          </div>
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                    <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:ring-amber-400 focus:border-amber-400" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:ring-amber-400 focus:border-amber-400" />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300">Your Question</label>
                    <textarea id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:ring-amber-400 focus:border-amber-400"></textarea>
                </div>
                <div className="text-center">
                    <button type="submit" className="w-full md:w-auto bg-amber-400 text-gray-900 font-bold py-3 px-12 rounded-lg text-lg hover:bg-amber-500 transition-colors duration-300">
                        Send Message
                    </button>
                </div>
            </form>
          </div>
        </div>
      </section>
    );
};


// App Download Section Component
const AppDownload: React.FC = () => (
    <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-extrabold text-white">Download Our App</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">Get exclusive offers, book appointments, and track your service history right from your phone.</p>
            <div className="mt-8 flex justify-center items-center gap-4 flex-wrap">
                <a href="#" className="flex items-center justify-center gap-3 bg-white text-gray-900 font-semibold py-3 px-6 rounded-lg transition-transform hover:scale-105">
                    <AppleIcon className="h-7 w-7" />
                    <div>
                        <p className="text-xs">Download on the</p>
                        <p className="text-lg -mt-1">App Store</p>
                    </div>
                </a>
                <a href="#" className="flex items-center justify-center gap-3 bg-white text-gray-900 font-semibold py-3 px-6 rounded-lg transition-transform hover:scale-105">
                    <GooglePlayIcon className="h-7 w-7" />
                    <div>
                        <p className="text-xs">GET IT ON</p>
                        <p className="text-lg -mt-1">Google Play</p>
                    </div>
                </a>
            </div>
        </div>
    </section>
);


// Footer Component
const Footer: React.FC = () => (
    <footer className="bg-black py-10">
        <div className="container mx-auto px-6 text-center text-gray-400">
            <h3 className="text-2xl font-bold text-amber-400 mb-4">Ms Sujan Auto Mobiles</h3>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-6">
                <div className="flex items-center gap-2">
                    <LocationIcon className="h-5 w-5 text-amber-400" />
                    <span>Motijheel, Culvert Road</span>
                </div>
                <div className="flex items-center gap-2">
                    <PhoneIcon className="h-5 w-5 text-amber-400" />
                    <a href="tel:01715057470" className="hover:text-amber-400 transition-colors">01715057470</a>
                </div>
            </div>
            <p className="text-sm">&copy; {new Date().getFullYear()} Ms Sujan Auto Mobiles. All Rights Reserved.</p>
        </div>
    </footer>
);

// Main App Component
const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        <ContactForm />
        <AppDownload />
      </main>
      <Footer />
    </div>
  );
};

export default App;`
  };


// Footer Component
const Footer: React.FC = () => {
    const handleDownload = async () => {
        if (!window.JSZip) {
            alert('File download library is not available. Please try again later.');
            return;
        }

        try {
            const zip = new window.JSZip();
            zip.file('index.html', fileContents['index.html']);
            zip.file('index.tsx', fileContents['index.tsx']);
            zip.file('App.tsx', fileContents['App.tsx']);
            zip.file('metadata.json', fileContents['metadata.json']);

            // Create a components folder
            const componentsFolder = zip.folder("components");
            componentsFolder.file('icons.tsx', fileContents['components/icons.tsx']);

            const content = await zip.generateAsync({ type: 'blob' });
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(content);
            link.download = 'ms-sujan-auto-mobiles-website.zip';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);

        } catch (error) {
            console.error("Failed to generate zip file:", error);
            alert("Sorry, there was an error creating the download file.");
        }
    };

    return (
        <footer className="bg-black py-10">
            <div className="container mx-auto px-6 text-center text-gray-400">
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Ms Sujan Auto Mobiles</h3>
                <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-6">
                    <div className="flex items-center gap-2">
                        <LocationIcon className="h-5 w-5 text-amber-400" />
                        <span>Motijheel, Culvert Road</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <PhoneIcon className="h-5 w-5 text-amber-400" />
                        <a href="tel:01715057470" className="hover:text-amber-400 transition-colors">01715057470</a>
                    </div>
                </div>
                <p className="text-sm">&copy; {new Date().getFullYear()} Ms Sujan Auto Mobiles. All Rights Reserved.</p>
                <div className="mt-6 flex justify-center">
                    <button onClick={handleDownload} className="flex items-center justify-center gap-2 bg-gray-700 text-amber-400 font-semibold py-2 px-5 rounded-lg transition-transform hover:scale-105 hover:bg-gray-600">
                        <DownloadIcon className="h-5 w-5" />
                        <span>Download Source Code</span>
                    </button>
                </div>
            </div>
        </footer>
    );
};


// Main App Component
const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        <ContactForm />
        <AppDownload />
      </main>
      <Footer />
    </div>
  );
};

export default App;