import React, { useState, useEffect } from 'react';

const ImageSlider = ({ project, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [loadedImages, setLoadedImages] = useState({});

  // Local image paths for each project
  const getProjectImages = (projectId) => {
    switch(projectId) {
      case 1: // Social Post Sharers
        return {
          images: [
            '/images/projects/social-post/dashboard.jpg',
            '/images/projects/social-post/analytics.jpg',
            '/images/projects/social-post/scheduler.jpg'
          ],
          titles: ['Dashboard Overview', 'Analytics Dashboard', 'Content Scheduler']
        };
      case 2: // Creative Design Network
        return {
          images: [
            '/images/projects/creative-design/gallery.jpg',
            '/images/projects/creative-design/collaboration.jpg',
            '/images/projects/creative-design/portfolio.jpg'
          ],
          titles: ['Design Gallery', 'Collaboration Space', 'Portfolio Showcase']
        };
      case 3: // Nursing Agency
        return {
          images: [
            '/images/projects/nursing-agency/dashboard.jpg',
            '/images/projects/nursing-agency/scheduling.jpg',
            '/images/projects/nursing-agency/compliance.jpg'
          ],
          titles: ['Staff Dashboard', 'Shift Scheduling', 'Compliance Tracker']
        };
      case 4: // Employee Portal
        return {
          images: [
            '/images/projects/employee-portal/dashboard.jpg',
            '/images/projects/employee-portal/leave.jpg',
            '/images/projects/employee-portal/performance.jpg'
          ],
          titles: ['Employee Dashboard', 'Leave Management', 'Performance Reviews']
        };
      case 5: // Web Consultant Hub
        return {
          images: [
            '/images/projects/web-consultant/profiles.jpg',
            '/images/projects/web-consultant/booking.jpg',
            '/images/projects/web-consultant/consultation.jpg'
          ],
          titles: ['Consultant Profiles', 'Booking System', 'Video Consultation']
        };
      case 6: // Placement Management System
        return {
          images: [
            '/images/projects/placement/dashboard.jpg',
            '/images/projects/placement/applications.jpg',
            '/images/projects/placement/companies.jpg',
            '/images/projects/placement/analytics.jpg'
          ],
          titles: ['Placement Dashboard', 'Student Applications', 'Company Portal', 'Analytics Reports']
        };
      default:
        return {
          images: ['/images/placeholder.jpg'],
          titles: ['Project Screenshot']
        };
    }
  };

  const screenshots = getProjectImages(project.id);
  const totalImages = screenshots.images.length;

  const preloadImage = (src) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(src);
      img.onerror = reject;
      img.src = src;
    });
  };

  useEffect(() => {
    // Preload images
    screenshots.images.forEach(async (src) => {
      try {
        await preloadImage(src);
        setLoadedImages(prev => ({ ...prev, [src]: true }));
      } catch (error) {
        console.error(`Failed to load image: ${src}`);
      }
    });
  }, []);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % totalImages);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 300);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return React.createElement('div', {
    className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in",
    onClick: (e) => {
      if (e.target === e.currentTarget) onClose();
    }
  },
    React.createElement('div', {
      className: "relative max-w-6xl w-full bg-darker rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-300 animate-slide-up"
    },
      // Header
      React.createElement('div', {
        className: "flex justify-between items-center p-6 border-b border-white/10 bg-gradient-to-r from-darker to-dark"
      },
        React.createElement('div', null,
          React.createElement('h3', { className: "text-2xl font-bold" }, project.title),
          React.createElement('p', { className: "text-gray-400 text-sm mt-1" },
            `${currentIndex + 1} / ${totalImages} • ${screenshots.titles[currentIndex]}`
          )
        ),
        React.createElement('button', {
          onClick: onClose,
          className: "text-gray-400 hover:text-white transition-colors duration-200 text-2xl w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"
        }, "✕")
      ),
      
      // Image Container
      React.createElement('div', {
        className: "relative bg-dark/50"
      },
        // Main Image
        React.createElement('div', {
          className: "relative aspect-video flex items-center justify-center p-8"
        },
          !loadedImages[screenshots.images[currentIndex]] && 
            React.createElement('div', {
              className: "absolute inset-0 flex items-center justify-center"
            },
              React.createElement('div', {
                className: "w-12 h-12 border-4 border-teal-400 border-t-transparent rounded-full animate-spin"
              })
            ),
          React.createElement('img', {
            src: screenshots.images[currentIndex],
            alt: screenshots.titles[currentIndex],
            className: `max-w-full max-h-[70vh] object-contain rounded-lg transition-all duration-300 ${
              loadedImages[screenshots.images[currentIndex]] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`,
            onError: (e) => {
              e.target.src = '/images/fallback.jpg';
            }
          })
        ),
        
        // Navigation Buttons
        totalImages > 1 && React.createElement(React.Fragment, null,
          React.createElement('button', {
            onClick: prevSlide,
            className: "absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          },
            React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
              React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 19l-7-7 7-7" })
            )
          ),
          React.createElement('button', {
            onClick: nextSlide,
            className: "absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          },
            React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
              React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 5l7 7-7 7" })
            )
          )
        )
      ),
      
      // Thumbnail Navigation
      totalImages > 1 && React.createElement('div', {
        className: "p-4 border-t border-white/10 bg-darker/50"
      },
        React.createElement('div', {
          className: "flex gap-3 overflow-x-auto justify-center px-4"
        },
          screenshots.images.map((image, index) =>
            React.createElement('button', {
              key: index,
              onClick: () => goToSlide(index),
              className: `relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all duration-200 ${
                currentIndex === index ? 'ring-2 ring-teal-400 scale-110' : 'opacity-60 hover:opacity-100'
              }`
            },
              React.createElement('img', {
                src: image,
                alt: `Thumbnail ${index + 1}`,
                className: "w-full h-full object-cover",
                onError: (e) => {
                  e.target.src = '/images/placeholder-thumb.jpg';
                }
              }),
              currentIndex === index && 
                React.createElement('div', {
                  className: "absolute inset-0 border-2 border-teal-400 rounded-lg"
                })
            )
          )
        )
      ),
      
      // Footer with actions
      React.createElement('div', {
        className: "p-4 border-t border-white/10 flex justify-between items-center text-sm text-gray-400"
      },
        React.createElement('div', { className: "flex gap-4" },
          React.createElement('span', { className: "flex items-center gap-1" },
            React.createElement('svg', { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
              React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" })
            ),
            "Use arrow keys to navigate"
          ),
          React.createElement('span', { className: "flex items-center gap-1" },
            React.createElement('svg', { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
              React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M27 12c0 1.5-1.2 2.7-2.7 2.7H15.8c-1.5 0-2.7-1.2-2.7-2.7V5.8c0-1.5 1.2-2.7 2.7-2.7h8.5c1.5 0 2.7 1.2 2.7 2.7v6.2z" })
            ),
            "ESC to close"
          )
        ),
        React.createElement('a', {
          href: project.demo,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-teal-400 hover:text-teal-300 transition-colors flex items-center gap-1"
        },
          "View Live Demo",
          React.createElement('svg', { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
            React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" })
          )
        )
      )
    )
  );
};

export default ImageSlider;