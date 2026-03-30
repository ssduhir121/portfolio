import React from 'react';

const About = () => {
  return React.createElement('section', { 
    id: "about", 
    className: "section-padding bg-gradient-to-b from-dark to-gray-900" 
    },
    React.createElement('div', { className: "container-custom" },
      React.createElement('h2', { className: "text-4xl md:text-5xl font-bold text-center mb-12" },
        "About ",
        React.createElement('span', { className: "gradient-text" }, "Me")
      ),
      React.createElement('div', { className: "max-w-4xl mx-auto" },
        React.createElement('div', { className: "glass-effect p-8 md:p-10" },
          React.createElement('p', { className: "text-lg text-gray-300 mb-6 leading-relaxed" },
            "I'm a passionate ",
            React.createElement('span', { className: "text-indigo-400 font-semibold" }, "MERN Stack Developer"),
            " with 4+ years of experience building full-stack web applications. I specialize in creating responsive, user-friendly interfaces and robust backend systems that deliver exceptional performance and user experience."
          ),
          React.createElement('p', { className: "text-lg text-gray-300 mb-6 leading-relaxed" },
            "My journey in web development started with a curiosity for how things work on the internet. Today, I'm dedicated to crafting solutions that solve real-world problems. I believe in writing clean, maintainable code and continuously learning new technologies."
          ),
          React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mt-8" },
            React.createElement('div', { className: "text-center p-4 rounded-lg bg-white/5" },
              React.createElement('div', { className: "text-3xl font-bold text-indigo-400 mb-2" }, "4+"),
              React.createElement('div', { className: "text-gray-400" }, "Years Experience")
            ),
            React.createElement('div', { className: "text-center p-4 rounded-lg bg-white/5" },
              React.createElement('div', { className: "text-3xl font-bold text-indigo-400 mb-2" }, "15+"),
              React.createElement('div', { className: "text-gray-400" }, "Projects Completed")
            ),
            React.createElement('div', { className: "text-center p-4 rounded-lg bg-white/5" },
              React.createElement('div', { className: "text-3xl font-bold text-indigo-400 mb-2" }, "10+"),
              React.createElement('div', { className: "text-gray-400" }, "Happy Clients")
            )
          )
        )
      )
    )
  );
};

export default About;