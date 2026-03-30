

// import React, { useState, useEffect } from 'react';

// const Navbar = () => {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
      
//       const sections = ['home', 'about', 'skills', 'projects', 'contact'];
//       const scrollPosition = window.scrollY + 100;
      
//       for (const section of sections) {
//         const element = document.getElementById(section);
//         if (element && scrollPosition >= element.offsetTop) {
//           setActiveSection(section);
//         }
//       }
//     };
    
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const navItems = [
//     { name: '⌂', label: 'Home', href: '#home' },
//     { name: '👤', label: 'About', href: '#about' },
//     { name: '⚡', label: 'Skills', href: '#skills' },
//     { name: '🚀', label: 'Projects', href: '#projects' },
//     { name: '💌', label: 'Contact', href: '#contact' }
//   ];

//   return React.createElement('nav', {
//     className: `fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
//       scrolled ? 'bg-darker/95 backdrop-blur-xl shadow-2xl' : 'bg-transparent'
//     }`
//   }, 
//     React.createElement('div', { className: "container-custom py-4" },
//       React.createElement('div', { className: "flex justify-between items-center" },
//         React.createElement('a', { 
//           href: "#home", 
//           className: "relative text-3xl font-bold group"
//         },
//           React.createElement('span', { className: "relative z-10" }, "✨"),
//           React.createElement('span', { className: "absolute -inset-1 bg-gradient-to-r from-red-500 to-teal-400 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000" })
//         ),
        
//         React.createElement('div', { className: "hidden md:flex gap-2" },
//           navItems.map((item) =>
//             React.createElement('a', {
//               key: item.label,
//               href: item.href,
//               className: `relative px-4 py-2 text-lg transition-all duration-300 group ${
//                 activeSection === item.label.toLowerCase()
//                   ? 'text-teal-400'
//                   : 'text-gray-300 hover:text-teal-400'
//               }`
//             },
//               React.createElement('span', { className: "relative z-10" }, item.name),
//               React.createElement('span', { className: "absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-500 to-teal-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" })
//             )
//           )
//         ),
        
//         React.createElement('button', {
//           onClick: () => setMobileMenuOpen(!mobileMenuOpen),
//           className: "md:hidden text-white focus:outline-none"
//         },
//           React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
//             mobileMenuOpen 
//               ? React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" })
//               : React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 6h16M4 12h16M4 18h16" })
//           )
//         )
//       ),
      
//       mobileMenuOpen && React.createElement('div', { className: "md:hidden mt-4 py-4 bg-darker/95 backdrop-blur-xl rounded-2xl" },
//         navItems.map((item) =>
//           React.createElement('a', {
//             key: item.label,
//             href: item.href,
//             onClick: () => setMobileMenuOpen(false),
//             className: `block py-3 px-4 text-center transition-all duration-300 ${
//               activeSection === item.label.toLowerCase()
//                 ? 'text-teal-400 bg-white/5'
//                 : 'text-gray-300 hover:text-teal-400'
//             }`
//           }, `${item.name} ${item.label}`)
//         )
//       )
//     )
//   );
// };

// export default Navbar;




import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredItem, setHoveredItem] = useState(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Detect scroll direction
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHidden(true); // Hide navbar on scroll down
      } else {
        setHidden(false); // Show navbar on scroll up
      }
      setLastScrollY(currentScrollY);
      
      // Change background on scroll
      setScrolled(window.scrollY > 50);
      
      // Update active section
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(section);
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileMenuOpen && !e.target.closest('nav')) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [mobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { name: '⌂', label: 'Home', href: '#home', description: 'Welcome' },
    { name: '👤', label: 'About', href: '#about', description: 'Who I am' },
    { name: '⚡', label: 'Skills', href: '#skills', description: 'What I do' },
    { name: '🚀', label: 'Projects', href: '#projects', description: 'My work' },
    { name: '💌', label: 'Contact', href: '#contact', description: 'Get in touch' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return React.createElement('nav', {
    className: `fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      hidden ? '-translate-y-full' : 'translate-y-0'
    } ${
      scrolled 
        ? 'bg-darker/95 backdrop-blur-xl shadow-2xl border-b border-white/10' 
        : 'bg-transparent'
    }`
  }, 
    React.createElement('div', { className: "container-custom py-3 md:py-4" },
      React.createElement('div', { className: "flex justify-between items-center" },
        // Logo with animation
        React.createElement('a', { 
          href: "#home", 
          onClick: scrollToTop,
          className: "relative group cursor-pointer"
        },
          React.createElement('div', { className: "flex items-center gap-2" },
            React.createElement('div', { 
              className: "relative text-3xl font-bold transition-all duration-300 group-hover:scale-110"
            },
              React.createElement('span', { className: "relative z-10" }, "✨"),
              React.createElement('div', { 
                className: "absolute inset-0 bg-gradient-to-r from-red-500 to-teal-400 rounded-full blur-lg opacity-0 group-hover:opacity-75 transition-all duration-500" 
              })
            ),
            React.createElement('div', { className: "hidden sm:block" },
              React.createElement('div', { className: "text-sm font-semibold bg-gradient-to-r from-red-500 to-teal-400 bg-clip-text text-transparent" }, "Sudhir sah"),
              React.createElement('div', { className: "text-[10px] text-gray-500" }, "MERN Developer")
            )
          )
        ),
        
        // Desktop Navigation
        React.createElement('div', { className: "hidden md:flex gap-1 lg:gap-2" },
          navItems.map((item) =>
            React.createElement('a', {
              key: item.label,
              href: item.href,
              onMouseEnter: () => setHoveredItem(item.label),
              onMouseLeave: () => setHoveredItem(null),
              className: `relative px-3 lg:px-4 py-2 transition-all duration-300 group`,
            },
              // Main icon and label container
              React.createElement('div', { className: "flex flex-col items-center" },
                React.createElement('span', { 
                  className: `text-xl transition-all duration-300 ${
                    activeSection === item.label.toLowerCase() || hoveredItem === item.label
                      ? 'scale-110'
                      : 'scale-100'
                  }` 
                }, item.name),
                React.createElement('span', { 
                  className: `text-xs transition-all duration-300 ${
                    activeSection === item.label.toLowerCase()
                      ? 'text-teal-400'
                      : 'text-gray-500 group-hover:text-gray-300'
                  }` 
                }, item.label)
              ),
              
              // Active indicator
              activeSection === item.label.toLowerCase() && 
                React.createElement('div', { 
                  className: "absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-red-500 to-teal-400 rounded-full" 
                }),
              
              // Hover tooltip
              hoveredItem === item.label && 
                React.createElement('div', { 
                  className: "absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-darker border border-white/10 rounded-lg text-xs whitespace-nowrap animate-fade-in"
                }, item.description)
            )
          )
        ),
        
        // Right side - Contact Button (Desktop)
        React.createElement('div', { className: "hidden md:block" },
          React.createElement('a', {
            href: "#contact",
            className: "relative px-4 py-2 bg-gradient-to-r from-red-500 to-teal-400 rounded-full text-sm font-semibold overflow-hidden group transition-all duration-300 hover:scale-105"
          },
            React.createElement('span', { className: "relative z-10 flex items-center gap-1" },
              "Hire Me",
              React.createElement('span', { className: "group-hover:translate-x-1 transition-transform" }, "→")
            ),
            React.createElement('div', { className: "absolute inset-0 bg-gradient-to-r from-teal-400 to-red-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" })
          )
        ),
        
        // Mobile Menu Button
        React.createElement('button', {
          onClick: (e) => {
            e.stopPropagation();
            setMobileMenuOpen(!mobileMenuOpen);
          },
          className: "md:hidden relative w-10 h-10 flex items-center justify-center focus:outline-none",
          ariaLabel: "Menu"
        },
          React.createElement('div', { className: "relative" },
            React.createElement('span', { 
              className: `absolute w-5 h-0.5 bg-white transition-all duration-300 ${
                mobileMenuOpen ? 'rotate-45 top-0' : '-translate-y-1.5'
              }` 
            }),
            React.createElement('span', { 
              className: `absolute w-5 h-0.5 bg-white transition-all duration-300 ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }` 
            }),
            React.createElement('span', { 
              className: `absolute w-5 h-0.5 bg-white transition-all duration-300 ${
                mobileMenuOpen ? '-rotate-45 top-0' : 'translate-y-1.5'
              }` 
            })
          )
        )
      ),
      
      // Mobile Menu Overlay
      mobileMenuOpen && React.createElement('div', { 
        className: "fixed inset-0 bg-darker/95 backdrop-blur-xl z-40 md:hidden animate-fade-in",
        onClick: () => setMobileMenuOpen(false)
      },
        React.createElement('div', { 
          className: "flex flex-col items-center justify-center h-full gap-8",
          onClick: (e) => e.stopPropagation()
        },
          // Logo in mobile menu
          React.createElement('div', { className: "text-6xl mb-8 animate-float" }, "✨"),
          
          // Navigation items
          navItems.map((item, index) =>
            React.createElement('a', {
              key: item.label,
              href: item.href,
              onClick: () => setMobileMenuOpen(false),
              className: `flex flex-col items-center gap-2 transform transition-all duration-300 hover:scale-110 ${
                activeSection === item.label.toLowerCase()
                  ? 'text-teal-400'
                  : 'text-gray-300'
              }`,
              style: { animationDelay: `${index * 100}ms`, animation: 'slide-up 0.3s ease-out' }
            },
              React.createElement('span', { className: "text-4xl" }, item.name),
              React.createElement('span', { className: "text-sm font-semibold" }, item.label),
              React.createElement('span', { className: "text-xs text-gray-500" }, item.description)
            )
          ),
          
          // Hire Me button in mobile menu
          React.createElement('a', {
            href: "#contact",
            onClick: () => setMobileMenuOpen(false),
            className: "mt-8 px-8 py-3 bg-gradient-to-r from-red-500 to-teal-400 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105"
          }, "✨ Hire Me ✨"),
          
          // Social links in mobile menu
          React.createElement('div', { className: "flex gap-6 mt-8" },
            React.createElement('a', { 
              href: "https://fiverr.com/yourusername", 
              target: "_blank",
              className: "text-2xl hover:scale-110 transition-transform"
            }, "⭐"),
            React.createElement('a', { 
              href: "https://github.com/yourusername", 
              target: "_blank",
              className: "text-2xl hover:scale-110 transition-transform"
            }, "💻"),
            React.createElement('a', { 
              href: "https://linkedin.com/in/yourusername", 
              target: "_blank",
              className: "text-2xl hover:scale-110 transition-transform"
            }, "🔗")
          ),
          
          // Contact info in mobile menu
          React.createElement('div', { className: "text-center text-xs text-gray-500 mt-8" },
            React.createElement('p', null, "📧 your.email@example.com"),
            React.createElement('p', null, "💬 WhatsApp: +1 234 567 890")
          )
        )
      )
    )
  );
};

export default Navbar;