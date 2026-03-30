import React from 'react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return React.createElement('footer', { className: "bg-dark/50 backdrop-blur-lg border-t border-gray-800 py-8" },
    React.createElement('div', { className: "container-custom text-center" },
      React.createElement('button', {
        onClick: scrollToTop,
        className: "mb-4 text-indigo-400 hover:text-indigo-300 transition-all duration-300 transform hover:scale-110 inline-flex items-center gap-2"
      },
        React.createElement('svg', { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
          React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 10l7-7m0 0l7 7m-7-7v18" })
        ),
        "Back to Top"
      ),
      React.createElement('p', { className: "text-gray-400 text-sm" },
        "© ", new Date().getFullYear(), " Sudhir sah. All rights reserved ",
       
      )
    )
  );
};

export default Footer;