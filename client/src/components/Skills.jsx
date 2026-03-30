


// import React from 'react';

// const Skills = () => {
//   const skills = [
//     { name: "React", level: 95, icon: "⚛️", color: "#61dafb", description: "Hooks, Context, Redux, Next.js" },
//     { name: "Node.js", level: 90, icon: "🚀", color: "#68a063", description: "Express, REST APIs, GraphQL" },
//     { name: "MongoDB", level: 85, icon: "🍃", color: "#4db33d", description: "Aggregation, Indexing, Mongoose" },
//     { name: "Python", level: 80, icon: "🐍", color: "#3776ab", description: "Django, Flask, Data Science" },
//     { name: "Three.js", level: 75, icon: "🎨", color: "#000000", description: "3D Graphics, WebGL, Animations" },
//     { name: "TypeScript", level: 82, icon: "📘", color: "#3178c6", description: "Type Safety, Interfaces, Generics" }
//   ];

//   return React.createElement('section', { id: "skills", className: "section-padding" },
//     React.createElement('div', { className: "container-custom" },
//       React.createElement('h2', { className: "text-5xl md:text-6xl font-bold text-center mb-4" },
//         "Magical ",
//         React.createElement('span', { className: "bg-gradient-to-r from-red-500 to-teal-400 bg-clip-text text-transparent" }, "Abilities")
//       ),
//       React.createElement('p', { className: "text-center text-gray-400 mb-12 text-lg" },
//         "Crafting digital experiences with these powerful tools"
//       ),
      
//       React.createElement('div', { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6" },
//         skills.map((skill, index) =>
//           React.createElement('div', {
//             key: index,
//             className: "group relative transform hover:scale-105 transition-all duration-300"
//           },
//             React.createElement('div', { 
//               className: "absolute inset-0 bg-gradient-to-r from-red-500 to-teal-400 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500" 
//             }),
            
//             React.createElement('div', { className: "relative bg-darker/60 backdrop-blur-sm rounded-2xl p-6 border border-white/10 group-hover:border-teal-400/50 transition-all duration-300" },
//               React.createElement('div', { className: "flex items-center gap-4 mb-4" },
//                 React.createElement('div', { className: "text-4xl transform group-hover:scale-110 transition-transform duration-300" }, skill.icon),
//                 React.createElement('div', null,
//                   React.createElement('h3', { className: "text-xl font-bold" }, skill.name),
//                   React.createElement('p', { className: "text-xs text-gray-500" }, skill.description)
//                 )
//               ),
              
//               React.createElement('div', { className: "relative pt-2" },
//                 React.createElement('div', { className: "flex justify-between text-sm mb-2" },
//                   React.createElement('span', { className: "text-gray-400" }, "Mastery"),
//                   React.createElement('span', { className: "text-teal-400" }, `${skill.level}%`)
//                 ),
//                 React.createElement('div', { className: "w-full bg-white/10 rounded-full h-2 overflow-hidden" },
//                   React.createElement('div', {
//                     className: `h-full rounded-full transition-all duration-1000 group-hover:opacity-100`,
//                     style: { 
//                       width: `${skill.level}%`,
//                       background: `linear-gradient(90deg, ${skill.color}, var(--secondary))`,
//                       boxShadow: `0 0 10px ${skill.color}`
//                     }
//                   })
//                 )
//               ),
              
//               React.createElement('div', { 
//                 className: "absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-red-500 to-teal-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs"
//               }, "⭐")
//             )
//           )
//         )
//       )
//     )
//   );
// };

// export default Skills;


import React, { useState } from 'react';

const Skills = () => {
  const [showAll, setShowAll] = useState(false);
  
  const skills = [
    { name: "React.js", level: 92, icon: "⚛️", color: "#61dafb", description: "Hooks, Context, Redux, Next.js" },
    { name: "Node.js", level: 88, icon: "🚀", color: "#68a063", description: "Express.js, REST APIs, Authentication" },
    { name: "Express.js", level: 85, icon: "⚡", color: "#000000", description: "Middleware, Routing, API Development" },
    { name: "PHP", level: 82, icon: "🐘", color: "#777bb4", description: "OOP, MVC, REST APIs" },
    { name: "Laravel", level: 80, icon: "🔮", color: "#ff2d20", description: "Eloquent, Blade, Artisan, MVC" },
    { name: "MongoDB", level: 85, icon: "🍃", color: "#4db33d", description: "Aggregation, Indexing, Mongoose" },
    { name: "MySQL", level: 88, icon: "🗄️", color: "#4479a1", description: "Complex Queries, Joins, Optimization" },
    { name: "PostgreSQL", level: 82, icon: "🐘", color: "#336791", description: "Advanced Queries, PL/pgSQL, Indexing" },
    { name: "HTML5", level: 95, icon: "🌐", color: "#e34c26", description: "Semantic HTML, Accessibility, SEO" },
    { name: "CSS3", level: 92, icon: "🎨", color: "#264de4", description: "Flexbox, Grid, Animations, Responsive" },
    { name: "Tailwind CSS", level: 90, icon: "💨", color: "#06b6d4", description: "Utility-First, Custom Components, Responsive" },
    { name: "Bootstrap", level: 88, icon: "🎯", color: "#7952b3", description: "Grid System, Components, Custom Themes" }
  ];

  // Calculate how many skills to show (2 rows with 3 columns each = 6 skills by default)
  const defaultSkillsCount = 6; // 2 rows × 3 columns
  const displayedSkills = showAll ? skills : skills.slice(0, defaultSkillsCount);

  return React.createElement('section', { id: "skills", className: "section-padding" },
    React.createElement('div', { className: "container-custom" },
      React.createElement('h2', { className: "text-5xl md:text-6xl font-bold text-center mb-4" },
        "Magical ",
        React.createElement('span', { className: "bg-gradient-to-r from-red-500 to-teal-400 bg-clip-text text-transparent" }, "Abilities")
      ),
      React.createElement('p', { className: "text-center text-gray-400 mb-12 text-lg" },
        "Crafting digital experiences with these powerful tools"
      ),
      
      React.createElement('div', { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10" },
        displayedSkills.map((skill, index) =>
          React.createElement('div', {
            key: index,
            className: "group relative transform hover:scale-105 transition-all duration-300 animate-fadeIn"
          },
            React.createElement('div', { 
              className: "absolute inset-0 bg-gradient-to-r from-red-500 to-teal-400 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500" 
            }),
            
            React.createElement('div', { className: "relative bg-darker/60 backdrop-blur-sm rounded-2xl p-6 border border-white/10 group-hover:border-teal-400/50 transition-all duration-300" },
              React.createElement('div', { className: "flex items-center gap-4 mb-4" },
                React.createElement('div', { className: "text-4xl transform group-hover:scale-110 transition-transform duration-300" }, skill.icon),
                React.createElement('div', null,
                  React.createElement('h3', { className: "text-xl font-bold" }, skill.name),
                  React.createElement('p', { className: "text-xs text-gray-500" }, skill.description)
                )
              ),
              
              React.createElement('div', { className: "relative pt-2" },
                React.createElement('div', { className: "flex justify-between text-sm mb-2" },
                  React.createElement('span', { className: "text-gray-400" }, "Mastery"),
                  React.createElement('span', { className: "text-teal-400" }, `${skill.level}%`)
                ),
                React.createElement('div', { className: "w-full bg-white/10 rounded-full h-2 overflow-hidden" },
                  React.createElement('div', {
                    className: `h-full rounded-full transition-all duration-1000 group-hover:opacity-100`,
                    style: { 
                      width: `${skill.level}%`,
                      background: `linear-gradient(90deg, ${skill.color}, var(--secondary))`,
                      boxShadow: `0 0 10px ${skill.color}`
                    }
                  })
                )
              ),
              
              React.createElement('div', { 
                className: "absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-red-500 to-teal-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs"
              }, "⭐")
            )
          )
        )
      ),
      
      // Show More / Show Less Button
      React.createElement('div', { className: "text-center" },
        React.createElement('button', {
          onClick: () => setShowAll(!showAll),
          className: "group relative px-8 py-3 mb-8 bg-gradient-to-r from-red-500 to-teal-400 rounded-full font-semibold text-white hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        },
          React.createElement('span', { className: "relative z-10 flex items-center gap-2" },
            showAll ? "Show Less" : "Show More",
            React.createElement('span', { 
              className: "transform transition-transform duration-300",
              style: { display: "inline-block" }
            }, showAll ? "↑" : "↓")
          ),
          React.createElement('div', { 
            className: "absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-full transition-opacity duration-300" 
          })
        )
      )
    )
  );
};

export default Skills;