
import React, { useState, useEffect, useRef } from 'react';

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [expandedProject, setExpandedProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [visibleProjects, setVisibleProjects] = useState(6);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showAllTech, setShowAllTech] = useState({});
  const [showDemoRequest, setShowDemoRequest] = useState(false);
  const [selectedProjectForDemo, setSelectedProjectForDemo] = useState(null);
  
  const projectsRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "Social Post Sharers",
      client: "Confidential (Digital Marketing Agency)",
      shortDesc: "Social media management platform for content scheduling and analytics",
      description: "Built a comprehensive social media management tool with post scheduling, content calendar, engagement tracking, and team collaboration features. The platform supports multiple social media platforms and includes role-based access control.",
      tech: ["React", "Node.js", "MongoDB", "Express", "JWT", "Socket.io", "Tailwind CSS", "Axios", "Multer", "Node-Cron"],
      icon: "📱",
      gradient: "from-orange-500 to-red-500",
      features: [
        "Multi-platform post scheduling",
        "Content calendar view",
        "Analytics dashboard",
        "Team collaboration tools",
        "Image upload and management",
        "Automated posting",
        "Client reporting",
        "Engagement tracking"
      ],
      color: "#f97316",
      challenge: "Marketing agency needed an efficient way to manage content across multiple client accounts",
      solution: "Developed custom dashboard with scheduling and analytics capabilities",
      outcome: "Streamlined content management workflow for the agency",
      category: "Social Media",
      duration: "3 months",
      completionDate: "March 2024",
      isConfidential: true
    },
    {
      id: 2,
      title: "Creative Design Network",
      client: "Creative Professionals Community",
      shortDesc: "Portfolio platform for designers to showcase their work",
      description: "Created a portfolio platform with customizable layouts, project galleries, and client contact forms. Focused on visual presentation and user experience for creative professionals.",
      tech: ["React", "Tailwind CSS", "Express", "PostgreSQL", "Cloudinary", "Framer Motion", "React Router", "JWT"],
      icon: "🎨",
      gradient: "from-purple-500 to-pink-500",
      features: [
        "Customizable portfolio pages",
        "Image gallery with lightbox",
        "Project categorization",
        "Contact forms",
        "User profiles",
        "Social media integration",
        "Responsive design",
        "SEO optimization"
      ],
      color: "#a855f7",
      challenge: "Designers needed a professional platform to showcase their work to potential clients",
      solution: "Built customizable portfolio platform with focus on visual presentation",
      outcome: "Platform helps designers present their work professionally",
      category: "Creative",
      duration: "4 months",
      completionDate: "January 2024",
      isConfidential: false
    },
    {
      id: 3,
      title: "Nursing Agency Management System",
      client: "Confidential (Healthcare Staffing Agency)",
      shortDesc: "Staff management system for healthcare staffing coordination",
      description: "Developed a staff management system with nurse profiles, shift scheduling, facility requirements tracking, and availability management. Streamlined communication between agency and healthcare facilities.",
      tech: ["React", "Node.js", "PostgreSQL", "Express", "JWT", "Redux", "Material-UI", "Date-fns"],
      icon: "🏥",
      gradient: "from-green-500 to-teal-500",
      features: [
        "Nurse profile management",
        "Shift scheduling system",
        "Availability tracking",
        "Facility management",
        "Shift assignment",
        "Notification system",
        "Reporting dashboard",
        "Document management"
      ],
      color: "#10b981",
      challenge: "Agency struggled with manual shift coordination and staff availability tracking",
      solution: "Built digital system to streamline scheduling and communication",
      outcome: "Improved coordination efficiency between agency and healthcare facilities",
      category: "Healthcare",
      duration: "4 months",
      completionDate: "December 2023",
      isConfidential: true
    },
    {
      id: 4,
      title: "Employee Portal",
      client: "Confidential (Corporate Client)",
      shortDesc: "HR management system for employee records and leave tracking",
      description: "Created an internal employee portal for HR management including employee profiles, leave requests, document storage, and role-based access control. Replaced manual paper-based processes.",
      tech: ["Vue.js", "Laravel", "MySQL", "Bootstrap", "PHP", "REST API", "JWT"],
      icon: "👥",
      gradient: "from-blue-500 to-indigo-500",
      features: [
        "Employee database",
        "Leave request system",
        "Document repository",
        "Attendance tracking",
        "Department management",
        "Role-based access",
        "Report generation",
        "Notification system"
      ],
      color: "#3b82f6",
      challenge: "HR team managed employee records manually using spreadsheets and paper forms",
      solution: "Developed digital portal to centralize HR operations",
      outcome: "Streamlined HR processes and improved data accessibility",
      category: "HR Tech",
      duration: "5 months",
      completionDate: "February 2024",
      isConfidential: true
    },
    {
      id: 5,
      title: "Web Consultant Hub",
      client: "Freelance Consultant Network",
      shortDesc: "Platform connecting businesses with web development consultants",
      description: "Built a marketplace platform with consultant profiles, project posting, messaging system, and project management tools. Focused on creating a reliable connection between clients and consultants.",
      tech: ["React", "Node.js", "MongoDB", "Express", "Stripe", "Socket.io", "Tailwind CSS"],
      icon: "💼",
      gradient: "from-cyan-500 to-blue-500",
      features: [
        "Consultant profiles",
        "Project listings",
        "Messaging system",
        "Project management",
        "Payment integration",
        "Review system",
        "Search and filters",
        "Booking system"
      ],
      color: "#06b6d4",
      challenge: "Clients struggled to find reliable web development consultants",
      solution: "Created platform to connect businesses with qualified consultants",
      outcome: "Simplified the hiring process for web development services",
      category: "Marketplace",
      duration: "6 months",
      completionDate: "November 2023",
      isConfidential: false
    },
    {
      id: 6,
      title: "Placement Management System",
      client: "Confidential (Educational Institution)",
      shortDesc: "Campus placement system for student recruitment management",
      description: "Developed a comprehensive placement management system with student profiles, company management, application tracking, interview scheduling, and offer letter management.",
      tech: ["MERN Stack", "Redux", "Tailwind CSS", "Socket.io", "JWT", "NodeMailer", "Chart.js", "Express-Validator"],
      icon: "🎯",
      gradient: "from-amber-500 to-rose-500",
      features: [
        "Student profile management",
        "Company registration",
        "Job posting system",
        "Application tracking",
        "Interview scheduling",
        "Offer letter management",
        "Analytics dashboard",
        "Email notifications",
        "Resume management",
        "Placement reports"
      ],
      color: "#f59e0b",
      challenge: "Educational institution needed to streamline campus placement processes",
      solution: "Built end-to-end placement management platform",
      outcome: "Digitized and simplified recruitment coordination",
      category: "EdTech",
      duration: "8 months",
      completionDate: "Current Project",
      isConfidential: true,
      highlights: [
        "End-to-end placement workflow",
        "Real-time notifications",
        "Interactive dashboard",
        "Comprehensive reporting"
      ]
    }
  ];

  // Toggle show all tech stack
  const toggleTechStack = (projectId, e) => {
    e.stopPropagation();
    setShowAllTech(prev => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  // Handle demo request
  const handleDemoRequest = (project, e) => {
    e.stopPropagation();
    setSelectedProjectForDemo(project);
    setShowDemoRequest(true);
  };

  // Close demo request modal
  const closeDemoRequest = () => {
    setShowDemoRequest(false);
    setSelectedProjectForDemo(null);
  };

  // Filter and sort projects
  const getFilteredProjects = () => {
    let filtered = projects;
    
    if (selectedCategory !== "All") {
      filtered = filtered.filter(project => project.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(project => 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.shortDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.tech.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    switch(sortBy) {
      case "newest":
        filtered.sort((a, b) => new Date(b.completionDate) - new Date(a.completionDate));
        break;
      case "duration":
        filtered.sort((a, b) => parseInt(b.duration) - parseInt(a.duration));
        break;
      default:
        filtered.sort((a, b) => a.id - b.id);
    }
    
    return filtered;
  };

  const filteredProjects = getFilteredProjects();
  const displayedProjects = filteredProjects.slice(0, visibleProjects);
  const hasMore = visibleProjects < filteredProjects.length;

  const loadMore = () => {
    setVisibleProjects(prev => prev + 3);
  };

  const handleProjectClick = (project) => {
    setExpandedProject(expandedProject === project.id ? null : project.id);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoryCounts = {
    All: projects.length,
    ...projects.reduce((acc, project) => {
      acc[project.category] = (acc[project.category] || 0) + 1;
      return acc;
    }, {})
  };

  // Demo Request Modal Component
  const DemoRequestModal = () => {
    if (!showDemoRequest || !selectedProjectForDemo) return null;
    
    const [formData, setFormData] = React.useState({
      name: '',
      email: '',
      message: ''
    });
    const [sending, setSending] = React.useState(false);
    const [sent, setSent] = React.useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      setSending(true);
      
      setTimeout(() => {
        setSending(false);
        setSent(true);
        setTimeout(() => {
          closeDemoRequest();
          setSent(false);
        }, 2000);
      }, 1500);
    };

    return React.createElement('div', {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in",
      onClick: (e) => {
        if (e.target === e.currentTarget) closeDemoRequest();
      }
    },
      React.createElement('div', {
        className: "relative max-w-md w-full bg-darker rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-300 animate-slide-up"
      },
        React.createElement('div', {
          className: "p-6 border-b border-white/10 bg-gradient-to-r from-darker to-dark"
        },
          React.createElement('div', { className: "flex justify-between items-center" },
            React.createElement('div', null,
              React.createElement('h3', { className: "text-2xl font-bold" }, "Request Demo"),
              React.createElement('p', { className: "text-gray-400 text-sm mt-1" }, selectedProjectForDemo.title)
            ),
            React.createElement('button', {
              onClick: closeDemoRequest,
              className: "text-gray-400 hover:text-white transition-colors duration-200 text-2xl w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"
            }, "✕")
          )
        ),
        
        sent ? 
          React.createElement('div', { className: "p-8 text-center" },
            React.createElement('div', { className: "text-6xl mb-4" }, "✅"),
            React.createElement('h4', { className: "text-xl font-bold mb-2" }, "Request Sent!"),
            React.createElement('p', { className: "text-gray-400" }, "I'll get back to you within 24 hours.")
          ) :
          React.createElement('form', { onSubmit: handleSubmit, className: "p-6 space-y-4" },
            React.createElement('div', null,
              React.createElement('label', { className: "block text-sm font-medium mb-2 text-gray-300" }, "Your Name *"),
              React.createElement('input', {
                type: "text",
                required: true,
                value: formData.name,
                onChange: (e) => setFormData({...formData, name: e.target.value}),
                className: "w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-teal-400 transition-all duration-300 text-white"
              })
            ),
            React.createElement('div', null,
              React.createElement('label', { className: "block text-sm font-medium mb-2 text-gray-300" }, "Email Address *"),
              React.createElement('input', {
                type: "email",
                required: true,
                value: formData.email,
                onChange: (e) => setFormData({...formData, email: e.target.value}),
                className: "w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-teal-400 transition-all duration-300 text-white"
              })
            ),
            React.createElement('div', null,
              React.createElement('label', { className: "block text-sm font-medium mb-2 text-gray-300" }, "Message"),
              React.createElement('textarea', {
                rows: "3",
                value: formData.message,
                onChange: (e) => setFormData({...formData, message: e.target.value}),
                className: "w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-teal-400 transition-all duration-300 text-white resize-none",
                placeholder: "Tell me about your project or what you'd like to see in the demo..."
              })
            ),
            React.createElement('button', {
              type: "submit",
              disabled: sending,
              className: "w-full py-3 bg-gradient-to-r from-orange-500 to-cyan-500 rounded-lg font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50"
            },
              sending ? 'Sending...' : 'Request Demo Access'
            ),
            React.createElement('p', { className: "text-xs text-gray-500 text-center" },
              "I'll share demo credentials or schedule a walkthrough call"
            )
          )
      )
    );
  };

  return React.createElement(React.Fragment, null,
    React.createElement('section', { 
      id: "projects", 
      ref: projectsRef,
      className: "section-padding relative overflow-hidden bg-gradient-to-b from-darker to-dark" 
    },
      React.createElement('div', { className: "absolute inset-0 overflow-hidden pointer-events-none" },
        React.createElement('div', { className: "absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" }),
        React.createElement('div', { className: "absolute bottom-20 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float animation-delay-200" }),
        React.createElement('div', { className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float animation-delay-400" })
      ),
      
      React.createElement('div', { className: "container-custom relative z-10" },
        React.createElement('div', { className: "text-center mb-16" },
          React.createElement('div', { className: "inline-block mb-4" },
            React.createElement('div', { className: "text-6xl animate-bounce" }, "💼")
          ),
          React.createElement('h2', { className: "text-5xl md:text-7xl font-bold mb-4" },
            "Client ",
            React.createElement('span', { className: "bg-gradient-to-r from-orange-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent" }, "Projects")
          ),
          React.createElement('p', { className: "text-gray-400 text-lg max-w-2xl mx-auto" },
            "Real-world solutions delivered for businesses. Demo available upon request for all projects."
          ),
          React.createElement('div', { className: "w-24 h-1 bg-gradient-to-r from-orange-500 to-cyan-500 mx-auto mt-6 rounded-full" })
        ),
        
        // Search and Filter
        React.createElement('div', { className: "mb-12 space-y-4" },
          React.createElement('div', { className: "relative max-w-md mx-auto" },
            React.createElement('input', {
              type: "text",
              placeholder: "🔍 Search projects by name, technology, or description...",
              value: searchTerm,
              onChange: (e) => setSearchTerm(e.target.value),
              className: "w-full px-6 py-3 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-teal-400 transition-all duration-300 text-white placeholder-gray-500"
            }),
            searchTerm && React.createElement('button', {
              onClick: () => setSearchTerm(""),
              className: "absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            }, "✕")
          ),
          
          React.createElement('div', { className: "flex flex-wrap justify-between items-center gap-4" },
            React.createElement('div', { className: "flex flex-wrap gap-2" },
              Object.keys(categoryCounts).map((category) =>
                React.createElement('button', {
                  key: category,
                  onClick: () => {
                    setSelectedCategory(category);
                    setVisibleProjects(6);
                  },
                  className: `px-4 py-2 rounded-full transition-all duration-300 text-sm hover:scale-105 ${
                    selectedCategory === category 
                      ? 'bg-gradient-to-r from-orange-500 to-cyan-500 text-white shadow-lg' 
                      : 'bg-white/5 hover:bg-white/10 text-gray-300'
                  }`
                }, `${category} (${categoryCounts[category]})`)
              )
            ),
            
            React.createElement('div', { className: "flex gap-3" },
              React.createElement('select', {
                value: sortBy,
                onChange: (e) => setSortBy(e.target.value),
                className: "px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-teal-400 cursor-pointer"
              },
                React.createElement('option', { value: "featured" }, "✨ Featured"),
                React.createElement('option', { value: "newest" }, "🆕 Recently Completed"),
                React.createElement('option', { value: "duration" }, "⏱️ Project Duration")
              ),
              
              React.createElement('div', { className: "flex bg-white/5 rounded-lg p-1" },
                React.createElement('button', {
                  onClick: () => setViewMode("grid"),
                  className: `p-2 rounded transition-all ${viewMode === "grid" ? 'bg-teal-500 text-white' : 'text-gray-400'}`,
                  title: "Grid View"
                }, "⊞"),
                React.createElement('button', {
                  onClick: () => setViewMode("list"),
                  className: `p-2 rounded transition-all ${viewMode === "list" ? 'bg-teal-500 text-white' : 'text-gray-400'}`,
                  title: "List View"
                }, "≡")
              )
            )
          )
        ),
        
        React.createElement('div', { className: "mb-6 text-sm text-gray-400" },
          `Showing ${displayedProjects.length} of ${filteredProjects.length} projects`
        ),
        
        // Projects Display
        React.createElement('div', { 
          className: viewMode === "grid" 
            ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8" 
            : "space-y-4"
        },
          displayedProjects.map((project, index) =>
            React.createElement('div', {
              key: project.id,
              className: `relative group cursor-pointer transition-all duration-500 transform ${
                hoveredIndex === index ? 'scale-105' : 'scale-100'
              }`,
              onMouseEnter: () => setHoveredIndex(index),
              onMouseLeave: () => setHoveredIndex(null),
              onClick: () => handleProjectClick(project)
            },
              // Confidential Badge - Always visible for all projects
              React.createElement('div', { 
                className: "absolute -top-3 -right-3 z-20 bg-gradient-to-r from-gray-600 to-gray-800 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
              }, "🔒 CONFIDENTIAL"),
              
              React.createElement('div', { 
                className: `absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl blur-xl transition-all duration-500 ${
                  hoveredIndex === index ? 'opacity-70 blur-2xl' : 'opacity-0'
                }` 
              }),
              
              React.createElement('div', { 
                className: `relative bg-darker/80 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 ${
                  viewMode === "list" ? 'flex gap-6' : ''
                }`,
                style: { 
                  borderColor: hoveredIndex === index ? project.color : 'rgba(255,255,255,0.1)',
                  boxShadow: hoveredIndex === index ? `0 0 30px ${project.color}20` : 'none'
                }
              },
                React.createElement('div', { 
                  className: `absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`,
                  style: { background: `radial-gradient(circle at 50% 0%, ${project.color}20, transparent 70%)` }
                }),
                
                React.createElement('div', { 
                  className: `absolute top-4 right-4 text-xs px-2 py-1 rounded-full bg-white/10 backdrop-blur-sm`
                }, project.category),
                
                React.createElement('div', { className: viewMode === "list" ? "flex-1" : "" },
                  React.createElement('div', { 
                    className: `text-6xl mb-4 transform transition-all duration-300 ${
                      hoveredIndex === index ? 'scale-110 rotate-6' : 'scale-100'
                    } ${viewMode === "list" ? 'text-4xl' : ''}` 
                  }, project.icon),
                  
                  React.createElement('h3', { 
                    className: `font-bold mb-1 transition-colors duration-300 ${viewMode === "list" ? 'text-xl' : 'text-2xl'}`,
                    style: { color: hoveredIndex === index ? project.color : 'white' }
                  }, project.title),
                  
                  React.createElement('p', { className: "text-gray-400 text-sm mb-3" }, project.client),
                  
                  React.createElement('p', { className: "text-gray-400 mb-4 line-clamp-2" }, project.shortDesc),
                  
                  // Tech Stack with "Show More" functionality
                  React.createElement('div', { className: "mb-4" },
                    React.createElement('div', { className: "flex flex-wrap gap-2" },
                      (showAllTech[project.id] ? project.tech : project.tech.slice(0, 4)).map((tech, i) =>
                        React.createElement('span', {
                          key: i,
                          className: "px-2 py-1 bg-white/10 rounded-full text-xs transition-all duration-300",
                          style: { color: hoveredIndex === index ? project.color : '#2dd4bf' }
                        }, tech)
                      ),
                      project.tech.length > 4 && React.createElement('button', {
                        onClick: (e) => toggleTechStack(project.id, e),
                        className: "px-2 py-1 bg-white/10 rounded-full text-xs text-gray-400 hover:text-teal-400 transition-colors"
                      },
                        showAllTech[project.id] ? `Show less -${project.tech.length - 4}` : `+${project.tech.length - 4} more`
                      )
                    )
                  ),
                  
                  React.createElement('div', { className: "flex items-center gap-4 mb-4 pb-4 border-b border-white/10 flex-wrap" },
                    React.createElement('div', { className: "flex items-center gap-1" },
                      React.createElement('span', { className: "text-lg" }, "⏱️"),
                      React.createElement('span', { className: "text-sm text-gray-400" }, project.duration)
                    ),
                    React.createElement('div', { className: "flex items-center gap-1" },
                      React.createElement('span', { className: "text-lg" }, "📅"),
                      React.createElement('span', { className: "text-sm text-gray-400" }, project.completionDate)
                    ),
                    React.createElement('div', { className: "flex items-center gap-1" },
                      React.createElement('span', { className: "text-lg" }, "📌"),
                      React.createElement('button', {
                        onClick: (e) => handleDemoRequest(project, e),
                        className: "text-xs text-teal-400 hover:text-teal-300 transition-colors underline"
                      }, "Demo available upon request")
                    )
                  ),
                  
                  expandedProject === project.id && React.createElement('div', { 
                    className: "mt-4 pt-4 border-t border-white/20 animate-slide-down" 
                  },
                    React.createElement('p', { className: "text-gray-300 text-sm mb-3" }, project.description),
                    
                    React.createElement('div', { className: "grid gap-2 mb-3" },
                      React.createElement('div', { className: "p-2 rounded-lg bg-white/5" },
                        React.createElement('div', { className: "text-xs font-semibold text-teal-400 mb-1" }, "📌 Challenge"),
                        React.createElement('p', { className: "text-xs text-gray-300" }, project.challenge)
                      ),
                      React.createElement('div', { className: "p-2 rounded-lg bg-white/5" },
                        React.createElement('div', { className: "text-xs font-semibold text-teal-400 mb-1" }, "💡 Solution"),
                        React.createElement('p', { className: "text-xs text-gray-300" }, project.solution)
                      ),
                      React.createElement('div', { className: "p-2 rounded-lg bg-white/5" },
                        React.createElement('div', { className: "text-xs font-semibold text-teal-400 mb-1" }, "🏆 Outcome"),
                        React.createElement('p', { className: "text-xs text-gray-300" }, project.outcome)
                      )
                    ),
                    
                    React.createElement('div', { className: "flex flex-wrap gap-2 mb-3" },
                      project.features.map((feature, i) =>
                        React.createElement('span', {
                          key: i,
                          className: "px-2 py-1 bg-white/5 rounded-lg text-xs flex items-center gap-1"
                        },
                          React.createElement('span', null, "✓"),
                          feature
                        )
                      )
                    )
                  ),
                  
                  React.createElement('div', { className: "flex items-center justify-between mt-4" },
                    React.createElement('div', { className: "flex gap-3" },
                      React.createElement('button', {
                        onClick: (e) => handleDemoRequest(project, e),
                        className: "flex items-center gap-1 text-teal-400 hover:text-teal-300 transition-all duration-300 hover:scale-105"
                      },
                        React.createElement('svg', { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
                          React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" })
                        ),
                        "Request Demo"
                      )
                    ),
                    React.createElement('button', {
                      onClick: (e) => {
                        e.stopPropagation();
                        setExpandedProject(expandedProject === project.id ? null : project.id);
                      },
                      className: "flex items-center gap-1 text-sm transition-all duration-300 hover:scale-110",
                      style: { color: project.color }
                    },
                      expandedProject === project.id ? "Show Less ▲" : "Case Study ▼"
                    )
                  )
                )
              )
            )
          )
        ),
        
        hasMore && React.createElement('div', { className: "text-center mt-12" },
          React.createElement('button', {
            onClick: loadMore,
            className: "group relative px-8 py-3 bg-white/5 hover:bg-white/10 rounded-full font-semibold transition-all duration-300 hover:scale-105 border border-white/10"
          },
            React.createElement('span', { className: "flex items-center gap-2" },
              "View More Projects",
              React.createElement('span', { className: "group-hover:translate-y-1 transition-transform" }, "↓")
            )
          )
        ),
        
        showBackToTop && React.createElement('button', {
          onClick: scrollToTop,
          className: "fixed bottom-8 right-8 z-50 bg-gradient-to-r from-orange-500 to-cyan-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300 animate-bounce"
        },
          React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
            React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 10l7-7m0 0l7 7m-7-7v18" })
          )
        )
      )
    ),
    
    React.createElement(DemoRequestModal, null)
  );
};

export default Projects;