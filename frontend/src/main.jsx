import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

/**
 * MaiHoonNa - Senior Care Ecosystem
 * A single-file React implementation of the landing page.
 * The primary component 'App' is exported as default to handle environment rendering.
 */
const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    age: '',
    email: '',
    address: ''
  });

  const openForm = () => setIsModalOpen(true);
  const closeForm = () => {
    setIsModalOpen(false);
    setShowSuccess(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Form submission logic targeting a local server as per initial request
      const response = await fetch("http://localhost:3000/submit-form", {
        method: "POST",
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData),
      });

      if (response.ok) {
        setFormData({ name: '', gender: '', age: '', email: '', address: '' });
        setShowSuccess(true);
        setTimeout(() => {
          closeForm();
        }, 3000);
      } else {
        alert("Something went wrong");
      }
    } catch (err) {
      alert("Network error: Make sure your local server is running on port 3000");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen selection:bg-orange-100">
      
      {/* ================= HEADER ================= */}
      <header className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="text-xl font-bold text-orange-500">MaiHoonNa</div>
        <button 
          onClick={openForm}
          className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition shadow-sm active:scale-95"
        >
          Join Waitlist
        </button>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
          <div className="animate-in fade-in slide-in-from-left duration-700">
            <p className="text-sm text-orange-500 font-medium mb-2 uppercase tracking-wide">
              A whole new ecosystem of connected senior care
            </p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              We don't just care<br />
              for your parents.<br />
              <span className="text-orange-500">
                We help them live<br />with purpose.
              </span>
            </h1>
            <p className="mt-4 text-gray-600 text-lg">
              By blending compassionate human support with thoughtful technology,
              we ensure every senior feels cared for, confident, and never alone.
            </p>
            <div className="mt-8">
              <button 
                onClick={openForm}
                className="bg-orange-500 text-white px-8 py-3 rounded-full hover:bg-orange-600 transition shadow-lg active:scale-95 font-semibold"
              >
                Join the Waitlist
              </button>
            </div>
          </div>

          <div className="flex justify-center animate-in fade-in zoom-in duration-1000">
            <img
              src="WhatsApp Image 2026-02-04 at 6.22.54 PM.jpeg"
              alt="Senior Care"
              className="rounded-2xl shadow-2xl w-full max-w-md object-cover aspect-[4/5]"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500?text=Senior+Care'; }}
            />
          </div>
        </div>
      </section>

      {/* ================= CHALLENGE SECTION ================= */}
      <section className="bg-[#FFF1E6] py-20 text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Growing Old Shouldn't Mean<br />Growing Lonely
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
          Millions of seniors in India live alone, while their families live far away.
          Healthcare is fragmented. Care is inconsistent. Connection fades.
        </p>
        <p className="mt-6 font-semibold max-w-3xl mx-auto text-lg">
          <span className="text-orange-500">MaiHoonNa changes that.</span><br />
          We bring human companionship, connected healthcare, and family transparency
          into one trusted ecosystem.
        </p>
      </section>

      {/* ================= MISSION / VISION ================= */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="border border-gray-100 rounded-2xl p-10 text-center shadow-sm hover:shadow-md transition">
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-500 text-xl font-bold">1</div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To bridge human touch and technology by creating a trusted ecosystem
              of care companions and healthcare support for seniors.
            </p>
          </div>
          <div className="bg-[#1F2937] text-white rounded-2xl p-10 text-center shadow-sm hover:shadow-lg transition">
            <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">2</div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed">
              To build India's most trusted connected care ecosystem,
              where every home has a companion and every family feels supported.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-12 px-6 text-center bg-gray-50">
        <h3 className="text-xl font-bold mb-10 text-gray-400 tracking-widest uppercase">Core Values</h3>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { title: 'Empathy', desc: 'We listen first' },
            { title: 'Trust', desc: 'We protect dignity' },
            { title: 'Innovation', desc: 'We evolve with care' },
            { title: 'Connection', desc: 'We keep families close' }
          ].map((val, idx) => (
            <div key={idx} className="group">
              <p className="font-bold text-xl mb-1 group-hover:text-orange-500 transition">{val.title}</p>
              <p className="text-sm text-gray-500">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ALWAYS PRESENT ================= */}
      <section className="bg-orange-500 text-white py-20 text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Always Present</h2>
        <p className="italic text-xl mb-4 opacity-90">"Mai Hoon Na" means "I am here for you."</p>
        <p className="max-w-2xl mx-auto text-lg leading-relaxed opacity-80">
          Our name is our promise. We stand beside seniors and their families,
          24/7, without judgment, without compromise.
        </p>
      </section>

      {/* ================= WHAT MAKES US DIFFERENT ================= */}
      <section className="py-24 px-6 text-center">
        <h3 className="text-3xl font-bold mb-16">What Makes Us Different</h3>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          {[
            { h: 'Human Touch', p: 'Companions who listen, motivate, and help seniors live with dignity.' },
            { h: 'Connected Ecosystem', p: 'Smart tech keeps families informed with real-time updates and care visibility.' },
            { h: 'Peace of Mind', p: 'Know your parents are safe and emotionally fulfilled, even miles away.' }
          ].map((item, i) => (
            <div key={i} className="p-4">
              <h4 className="font-bold text-xl mb-3 text-orange-500">{item.h}</h4>
              <p className="text-gray-600 leading-relaxed">{item.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WAITLIST CTA ================= */}
      <section className="bg-[#2f2f2f] py-24 text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Be Part of India's Senior<br className="hidden md:block" /> Care Revolution
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
          Early members get priority access, updates, and exclusive benefits.
          Join us in building the ecosystem India’s seniors deserve.
        </p>
        <button 
          onClick={openForm}
          className="bg-orange-500 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-orange-600 transition shadow-xl active:scale-95"
        >
          Join the Waitlist
        </button>
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>We respect your privacy. No spam.</span>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-gray-100 py-10 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-lg shadow-sm">
              M
            </div>
            <div>
              <p className="font-bold text-gray-800 text-base">MaiHoonNa</p>
              <p className="text-xs">Care &amp; Connection</p>
            </div>
          </div>
          <p className="text-center font-medium">
            © 2026 MaiHoonNa. India's trusted senior care ecosystem.
          </p>
          <div className="flex gap-6 font-medium text-gray-600">
            <a href="#" className="hover:text-orange-500 transition">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500 transition">Terms &amp; Conditions</a>
          </div>
        </div>
      </footer>

      {/* ================= FORM MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl p-8 relative overflow-hidden animate-in zoom-in slide-in-from-bottom-4 duration-300">
            
            <button 
              onClick={closeForm}
              className="absolute top-4 right-4 text-gray-400 hover:text-black text-2xl transition"
            >
              ✕
            </button>

            <h2 className="text-3xl font-bold text-center mb-2">Share Your Details</h2>
            <p className="text-center text-gray-500 mb-8">
              Help us understand you better so we can serve you right.
            </p>

            {showSuccess && (
              <div className="mb-6 text-center text-green-700 font-bold bg-green-50 p-4 rounded-xl border border-green-100 animate-bounce">
                ✅ Form submitted successfully! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Full Name" 
                  required 
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition"
                />
                <select 
                  name="gender" 
                  required 
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition bg-white"
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="number" 
                  name="age" 
                  placeholder="Age" 
                  required 
                  value={formData.age}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition"
                />
                <input 
                  type="email" 
                  name="email" 
                  placeholder="Email Address" 
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition"
                />
              </div>

              <textarea 
                name="address" 
                placeholder="Address" 
                required 
                value={formData.address}
                onChange={handleInputChange}
                rows="3"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition resize-none"
              ></textarea>

              <button 
                type="submit" 
                disabled={isSubmitting || showSuccess}
                className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold text-lg hover:bg-orange-600 transition shadow-lg active:scale-95 disabled:bg-gray-300 disabled:scale-100"
              >
                {isSubmitting ? "Submitting..." : showSuccess ? "Done!" : "Submit Details"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;




ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
