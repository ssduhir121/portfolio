import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  // WhatsApp contact details
  const whatsappNumber = "+917827553115"; // Your WhatsApp number
  const whatsappMessage = "Hi! I'm interested in working with you.";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post('https://portfolio-1to6.onrender.com/api/contact', formData);
      toast.success('✨ Message sent successfully! ✨');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('💫 Failed to send. Try again? 💫');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodedMessage}`, '_blank');
  };

  const InputField = ({ label, name, type = "text", required = true }) => (
    React.createElement('div', { className: "relative mb-6" },
      React.createElement('input', {
        type: type,
        id: name,
        name: name,
        value: formData[name],
        onChange: handleChange,
        onFocus: () => setFocused(name),
        onBlur: () => setFocused(null),
        required: required,
        className: `w-full px-4 py-3 bg-transparent border-2 rounded-lg outline-none transition-all duration-300 text-white ${
          focused === name ? 'border-teal-400 shadow-lg shadow-teal-400/20' : 'border-gray-600 hover:border-teal-400'
        }`
      }),
      React.createElement('label', {
        htmlFor: name,
        className: `absolute left-4 transition-all duration-300 cursor-text ${
          formData[name] || focused === name
            ? '-top-3 text-xs text-teal-400 bg-darker px-1'
            : 'top-3 text-gray-400'
        }`
      }, label)
    )
  );

  return React.createElement('section', { id: "contact", className: "section-padding relative overflow-hidden" },
    React.createElement('div', { className: "absolute inset-0 opacity-30" },
      React.createElement('div', { className: "absolute top-20 left-10 text-6xl animate-float" }, "✨"),
      React.createElement('div', { className: "absolute bottom-20 right-10 text-6xl animate-float animation-delay-200" }, "💫"),
      React.createElement('div', { className: "absolute top-1/2 left-1/4 text-4xl animate-float animation-delay-400" }, "🌟")
    ),
    
    React.createElement('div', { className: "container-custom relative z-10" },
      React.createElement('h2', { className: "text-5xl md:text-6xl font-bold text-center mb-4" },
        "Let's Create ",
        React.createElement('span', { className: "bg-gradient-to-r from-red-500 to-teal-400 bg-clip-text text-transparent" }, "Magic")
      ),
      React.createElement('p', { className: "text-center text-gray-400 mb-12 text-lg" },
        "Ready to bring your ideas to life? Send me a message!"
      ),
      
      React.createElement('div', { className: "max-w-2xl mx-auto" },
        // WhatsApp Card
        React.createElement('div', { className: "mb-8 bg-gradient-to-r from-green-500/10 to-teal-500/10 rounded-2xl p-6 border border-green-500/30 hover:border-green-500/50 transition-all duration-300" },
          React.createElement('div', { className: "flex items-center justify-between flex-wrap gap-4" },
            React.createElement('div', { className: "flex items-center gap-4" },
              React.createElement('div', { className: "text-5xl" }, "💬"),
              React.createElement('div', null,
                React.createElement('h3', { className: "text-xl font-bold text-green-400" }, "WhatsApp Business"),
                React.createElement('p', { className: "text-gray-400 text-sm" }, "Quick response within 24 hours")
              )
            ),
            React.createElement('button', {
              onClick: handleWhatsAppClick,
              className: "group relative px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 rounded-full font-semibold text-white hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            },
              React.createElement('span', null, "Chat on WhatsApp"),
              React.createElement('span', { className: "text-xl" }, "📱")
            )
          ),
          React.createElement('div', { className: "mt-4 pt-4 border-t border-green-500/20" },
            React.createElement('p', { className: "text-gray-400 text-sm flex items-center gap-2" },
              React.createElement('span', { className: "text-green-400" }, "📞"),
              "WhatsApp: ",
              React.createElement('span', { className: "text-white font-mono" }, "+91 78275 53115")
            )
          )
        ),
        
        // OR Divider
        React.createElement('div', { className: "flex items-center gap-4 mb-8" },
          React.createElement('div', { className: "flex-1 h-px bg-gradient-to-r from-transparent to-teal-400" }),
          React.createElement('span', { className: "text-gray-400 text-sm" }, "OR"),
          React.createElement('div', { className: "flex-1 h-px bg-gradient-to-l from-transparent to-teal-400" })
        ),
        
        // Contact Form
        React.createElement('form', { onSubmit: handleSubmit, className: "bg-darker/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10" },
          React.createElement(InputField, { label: "Your Name ✨", name: "name" }),
          React.createElement(InputField, { label: "Email Address 📧", name: "email", type: "email" }),
          React.createElement('div', { className: "relative mb-6" },
            React.createElement('textarea', {
              id: "message",
              name: "message",
              rows: "5",
              value: formData.message,
              onChange: handleChange,
              onFocus: () => setFocused("message"),
              onBlur: () => setFocused(null),
              required: true,
              className: `w-full px-4 py-3 bg-transparent border-2 rounded-lg outline-none transition-all duration-300 text-white resize-none ${
                focused === "message" ? 'border-teal-400 shadow-lg shadow-teal-400/20' : 'border-gray-600 hover:border-teal-400'
              }`
            }),
            React.createElement('label', {
              htmlFor: "message",
              className: `absolute left-4 transition-all duration-300 cursor-text ${
                formData.message || focused === "message"
                  ? '-top-3 text-xs text-teal-400 bg-darker px-1'
                  : 'top-3 text-gray-400'
              }`
            }, "Your Message 💭")
          ),
          
          React.createElement('button', {
            type: "submit",
            disabled: loading,
            className: "w-full relative group overflow-hidden px-8 py-4 bg-gradient-to-r from-red-500 to-teal-400 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
          },
            React.createElement('span', { className: "relative z-10 flex items-center justify-center gap-2" },
              loading ? '✨ Sending... ✨' : '🚀 Send Message 🚀'
            ),
            React.createElement('div', { className: "absolute inset-0 bg-gradient-to-r from-teal-400 to-red-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" })
          )
        )
      )
    )
  );
};

export default Contact;