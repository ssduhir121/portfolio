import React, { useEffect, useRef } from 'react';

const Hero = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = `hsl(${Math.random() * 60 + 340}, 70%, 60%)`;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }
      
      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < 100; i++) {
        particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
      }
    };
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    
    resizeCanvas();
    initParticles();
    animate();
    
    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  // WhatsApp click handler
  const openWhatsApp = () => {
    window.open('https://wa.me/917827553115?text=Hi!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project', '_blank');
  };

  // Email click handler
  const sendEmail = () => {
    window.location.href = 'mailto:Pssudhir405@gmail.com?subject=Project%20Inquiry%20from%20Portfolio&body=Hi%20Sudhir,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.';
  };

  // Fiverr profile link
  const openFiverr = () => {
    window.open('https://www.fiverr.com/yourusername', '_blank');
  };

  // Upwork profile link
  const openUpwork = () => {
    window.open('https://www.upwork.com/freelancers/~yourusername', '_blank');
  };

  // LinkedIn profile link
  const openLinkedIn = () => {
    window.open('https://www.linkedin.com/in/yourusername', '_blank');
  };

  // GitHub profile link
  const openGitHub = () => {
    window.open('https://github.com/yourusername', '_blank');
  };

  return React.createElement('section', { 
    id: "home", 
    className: "min-h-screen flex items-center justify-center relative overflow-hidden",
    style: { position: 'relative' }
  },
    React.createElement('canvas', {
      ref: canvasRef,
      className: "absolute inset-0 w-full h-full",
      style: { pointerEvents: 'none' }
    }),
    
    React.createElement('div', { className: "relative z-10 text-center px-4" },
      // Profile Image with Fiverr Badge
      React.createElement('div', { className: "mb-8 floating-card" },
        React.createElement('div', { className: "relative inline-block" },
          React.createElement('div', { className: "absolute inset-0 bg-gradient-to-r from-red-500 to-teal-400 rounded-full blur-xl opacity-50 animate-pulse" }),
          React.createElement('div', { className: "relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-teal-400 shadow-2xl" },
            React.createElement('img', {
              src: "/1.png",
              alt: "Profile",
              className: "w-full h-full object-cover"
            })
          ),
          // Fiverr Level Badge
          React.createElement('div', { 
            className: "absolute -bottom-2 -right-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse"
          }, "⭐ 5-Star Seller")
        )
      ),
      
      // Name
      React.createElement('h1', { 
        className: "text-5xl md:text-8xl font-bold mb-4 glitch-text",
        "data-text": "Sudhir Sah"
      }, "Sudhir Sah"),
      
      // Title with Achievements
      React.createElement('div', { className: "mb-6" },
        React.createElement('p', { className: "text-2xl md:text-3xl text-gray-300 mb-2 flex items-center justify-center gap-2 flex-wrap" },
          React.createElement('span', { className: "inline-block animate-wave" }, "⚡"),
          "MERN Stack Developer",
          React.createElement('span', { className: "inline-block animate-wave" }, "✨")
        ),
        React.createElement('div', { className: "flex items-center justify-center gap-2 mt-2 flex-wrap" },
          React.createElement('div', { className: "flex items-center gap-1 bg-yellow-500/20 px-3 py-1 rounded-full" },
            React.createElement('span', { className: "text-yellow-400" }, "★★★★★"),
            React.createElement('span', { className: "text-sm text-gray-300" }, "Level 1 Seller")
          ),
          React.createElement('div', { className: "text-sm text-gray-400" }, "•"),
          React.createElement('div', { className: "text-sm text-teal-400" }, "Expert Full-Stack Developer")
        )
      ),
      
      // Contact Info Cards
      React.createElement('div', { className: "flex flex-wrap justify-center gap-4 mb-8" },
        // Email Card
        React.createElement('button', {
          onClick: sendEmail,
          className: "group flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 hover:border-teal-400 transition-all duration-300 hover:scale-105"
        },
          React.createElement('span', { className: "text-2xl" }, "📧"),
          React.createElement('div', { className: "text-left" },
            React.createElement('div', { className: "text-xs text-gray-400" }, "Email"),
            React.createElement('div', { className: "text-sm font-semibold group-hover:text-teal-400 transition-colors" }, "Pssudhir405@gmail.com")
          )
        ),
        
        // WhatsApp Card
        React.createElement('button', {
          onClick: openWhatsApp,
          className: "group flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 hover:border-teal-400 transition-all duration-300 hover:scale-105"
        },
          React.createElement('span', { className: "text-2xl" }, "💬"),
          React.createElement('div', { className: "text-left" },
            React.createElement('div', { className: "text-xs text-gray-400" }, "WhatsApp"),
            React.createElement('div', { className: "text-sm font-semibold group-hover:text-teal-400 transition-colors" }, "+91 7827553115")
          )
        ),
        
        // Fiverr Card
        React.createElement('button', {
          onClick: openFiverr,
          className: "group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-full border border-green-500/30 hover:border-green-500 transition-all duration-300 hover:scale-105"
        },
          React.createElement('span', { className: "text-2xl" }, "⭐"),
          React.createElement('div', { className: "text-left" },
            React.createElement('div', { className: "text-xs text-gray-400" }, "Fiverr"),
            React.createElement('div', { className: "text-sm font-semibold text-green-400" }, "Level 1 Seller")
          )
        )
      ),
      
      // Action Buttons
      React.createElement('div', { className: "flex gap-4 justify-center flex-wrap mb-12" },
        React.createElement('button', {
          onClick: scrollToContact,
          className: "relative px-8 py-4 bg-gradient-to-r from-red-500 to-teal-400 rounded-full font-bold text-lg overflow-hidden group magnetic-button"
        },
          React.createElement('span', { className: "relative z-10" }, "✨ Hire Me ✨"),
          React.createElement('div', { className: "absolute inset-0 bg-gradient-to-r from-teal-400 to-red-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" })
        ),
        
        React.createElement('a', {
          href: "#projects",
          className: "relative px-8 py-4 border-2 border-teal-400 rounded-full font-bold text-lg overflow-hidden group hover:bg-teal-400/10 transition-all duration-300"
        }, "🚀 View My Work 🚀")
      ),
      
      // Social Media Icons - Fiverr, Upwork, LinkedIn, GitHub
      React.createElement('div', { className: "flex gap-6 justify-center items-center mt-8" },
        // Fiverr Icon
        React.createElement('a', {
          href: "https://www.fiverr.com/s/Egzxqre",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "group relative w-12 h-12 flex items-center justify-center bg-white/5 rounded-full border border-white/10 hover:border-green-500 transition-all duration-300 hover:scale-110 hover:bg-gradient-to-r from-green-500/20 to-emerald-500/20"
        },
          React.createElement('svg', { 
            className: "w-6 h-6 group-hover:scale-110 transition-transform", 
            fill: "currentColor", 
            viewBox: "0 0 24 24"
          },
            React.createElement('path', { d: "M21.876 5.299c-.172-.344-.446-.623-.797-.79-.597-.28-1.302-.28-2.712-.28H5.633c-1.41 0-2.115 0-2.712.28-.351.167-.625.446-.797.79-.28.597-.28 1.302-.28 2.712v7.978c0 1.41 0 2.115.28 2.712.172.344.446.623.797.79.597.28 1.302.28 2.712.28h12.734c1.41 0 2.115 0 2.712-.28.351-.167.625-.446.797-.79.28-.597.28-1.302.28-2.712V8.011c0-1.41 0-2.115-.28-2.712zM8.352 15.484h-1.54v-5.21h1.54v5.21zm-.77-5.93c-.51 0-.924-.414-.924-.925 0-.51.414-.924.925-.924.51 0 .924.414.924.924 0 .511-.414.925-.925.925zm9.146 5.93h-1.54v-2.776c0-.663-.012-1.516-.924-1.516-.924 0-1.065.722-1.065 1.467v2.825h-1.54v-5.21h1.478v.71h.021c.206-.39.676-.797 1.454-.797 1.555 0 1.842 1.023 1.842 2.354v2.943z" })
          ),
          React.createElement('span', { className: "absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-darker border border-white/10 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity" }, "Fiverr")
        ),
        
        // Upwork Icon
        React.createElement('a', {
          href: "https://www.upwork.com/services/product/development-it-react-js-developer-front-end-mern-stack-web-application-expert-1975549347642568357?ref=project_share",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "group relative w-12 h-12 flex items-center justify-center bg-white/5 rounded-full border border-white/10 hover:border-green-500 transition-all duration-300 hover:scale-110 hover:bg-gradient-to-r from-green-500/20 to-emerald-500/20"
        },
          React.createElement('svg', { 
            className: "w-6 h-6 group-hover:scale-110 transition-transform", 
            fill: "currentColor", 
            viewBox: "0 0 24 24"
          },
            React.createElement('path', { d: "M18.561 13.158c-1.102 0-2.2-.207-3.2-.622-.5-.207-.8-.414-1.1-.622.9-1.8 1.4-3.8 1.5-5.9.1-.9.1-1.8.1-2.7h-2.2c0 .9-.1 1.8-.2 2.7-.2 1.6-.6 3.1-1.3 4.5-.4.7-.9 1.4-1.5 2-.3-.4-.6-.8-.8-1.3-.3-.6-.5-1.2-.6-1.9-.1-.5-.1-1-.1-1.5h-2.2c0 .9.1 1.8.2 2.7.2 1.4.6 2.8 1.1 4.1.5 1.1 1.2 2.2 2.1 3.1-1.1 1-2.5 1.6-4 1.6-3.4 0-6.2-2.8-6.2-6.2 0-3.4 2.8-6.2 6.2-6.2.5 0 1 .1 1.5.2v-2.2c-.5-.1-1-.1-1.5-.1-4.6 0-8.4 3.7-8.4 8.4s3.8 8.4 8.4 8.4c3.4 0 6.4-2.1 7.7-5.1.9.4 1.9.6 2.9.6 3.1 0 5.6-2.5 5.6-5.6s-2.5-5.6-5.6-5.6z" })
          ),
          React.createElement('span', { className: "absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-darker border border-white/10 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity" }, "Upwork")
        ),
        
        // LinkedIn Icon
        React.createElement('a', {
          href: "https://www.linkedin.com/in/sudhir-sah-369a75171/",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "group relative w-12 h-12 flex items-center justify-center bg-white/5 rounded-full border border-white/10 hover:border-blue-500 transition-all duration-300 hover:scale-110 hover:bg-blue-500/20"
        },
          React.createElement('svg', { 
            className: "w-6 h-6 group-hover:scale-110 transition-transform", 
            fill: "currentColor", 
            viewBox: "0 0 24 24"
          },
            React.createElement('path', { d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.204 0 22.225 0z" })
          ),
          React.createElement('span', { className: "absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-darker border border-white/10 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity" }, "LinkedIn")
        ),
        
        // GitHub Icon
        React.createElement('a', {
          href: "https://github.com/ssduhir121",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "group relative w-12 h-12 flex items-center justify-center bg-white/5 rounded-full border border-white/10 hover:border-purple-500 transition-all duration-300 hover:scale-110 hover:bg-purple-500/20"
        },
          React.createElement('svg', { 
            className: "w-6 h-6 group-hover:scale-110 transition-transform", 
            fill: "currentColor", 
            viewBox: "0 0 24 24"
          },
            React.createElement('path', { d: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" })
          ),
          React.createElement('span', { className: "absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-darker border border-white/10 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity" }, "GitHub")
        )
      )
    )
  );
};

export default Hero;