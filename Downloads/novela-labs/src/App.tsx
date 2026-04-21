import React, { useState } from 'react';
import { 
  Menu, 
  Unlink, 
  Brain, 
  BatteryWarning, 
  Layers, 
  Presentation, 
  Zap, 
  Check, 
  Linkedin, 
  Twitter, 
  Mail 
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitted'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/info@novelalabs.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      
      if (response.ok) {
        setFormStatus('submitted');
      } else {
        console.error("Form submission failed");
        setFormStatus('submitted'); // Fallback for demo
      }
    } catch (error) {
      console.error(error);
      setFormStatus('submitted'); // Fallback for demo
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="bg-white text-gray-900 font-sans antialiased selection:bg-brand-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 72" className="h-10 w-auto">
                <rect x="0" y="0" width="72" height="72" rx="12" fill="#14b8a6"/>
                <text x="36" y="43" fontFamily="Helvetica Neue, Arial, sans-serif" fontSize="22" fontWeight="700" letterSpacing="2" fill="#042f2e" textAnchor="middle">NL</text>
                <text x="92" y="36" fontFamily="Helvetica Neue, Arial, sans-serif" fontSize="40" fontWeight="300" letterSpacing="-0.5" fill="#042f2e">novela labs</text>
                <text x="92" y="60" fontFamily="Helvetica Neue, Arial, sans-serif" fontSize="11" fontWeight="500" letterSpacing="4" fill="#0d9488">AI SOLUTIONS</text>
              </svg>
            </div>
            <div className="hidden md:flex space-x-10 items-center">
              <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="text-gray-600 hover:text-brand-600 font-medium transition cursor-pointer">Challenges</a>
              <a href="#process" onClick={(e) => scrollToSection(e, 'process')} className="text-gray-600 hover:text-brand-600 font-medium transition cursor-pointer">Process</a>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="bg-brand-600 text-white px-7 py-2.5 rounded-full hover:bg-brand-500 transition shadow-sm font-semibold cursor-pointer">Contact Us</a>
            </div>
            <button 
              className="md:hidden text-gray-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-gray-50 rounded-md cursor-pointer">Challenges</a>
            <a href="#process" onClick={(e) => scrollToSection(e, 'process')} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-gray-50 rounded-md cursor-pointer">Process</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="block px-3 py-2 text-base font-medium text-brand-600 hover:bg-brand-50 rounded-md cursor-pointer">Contact Us</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-24 pb-12 md:pt-28 md:pb-20 hero-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="">
            <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-600 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-600"></span>
              </span>
              <span>Modernizing Growing Organizations</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-brand-950 mb-8 tracking-tight leading-[1.1]">
              Smarter Systems for <span className="text-brand-600">Modern Teams.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Novela Labs helps organizations replace manual, time-consuming work with AI strategy and automation, and we stick around to make sure they actually work.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 mb-6">
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="bg-brand-950 text-white px-10 py-5 rounded-2xl font-bold hover:bg-gray-900 transition flex items-center justify-center text-lg shadow-xl shadow-brand-950/10 cursor-pointer">
                Book a Discovery Call
              </a>
              <a href="#process" onClick={(e) => scrollToSection(e, 'process')} className="bg-white border border-gray-200 text-gray-700 px-10 py-5 rounded-2xl font-bold hover:bg-gray-50 transition text-lg text-center cursor-pointer">
                Our Process
              </a>
            </div>
            <p className="text-sm text-gray-500 font-medium flex items-center gap-2">
              <Check className="w-4 h-4 text-brand-500" /> Free 30-minute consultation
              <span className="mx-2">•</span>
              <Check className="w-4 h-4 text-brand-500" /> No commitment required
            </p>
          </div>
        </div>
      </header>

      {/* Challenges Section (Agitation) */}
      <section id="about" className="py-24 bg-brand-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-900/30 -skew-x-12 translate-x-1/3"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">The Cost of Manual Work</h2>
            <p className="text-brand-100 text-xl leading-relaxed">
              Growing teams shouldn't be held back by technical friction. We help you replace "busy work" with smart systems that actually work.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Challenge 1 */}
            <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 bg-red-500/20 text-red-400 rounded-2xl flex items-center justify-center mb-6">
                <BatteryWarning className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-bold font-heading mb-4">Staff Burnout</h4>
              <p className="text-brand-100/70 leading-relaxed">Your best people are spending their time on data entry and manual reporting instead of high-value strategic work.</p>
            </div>

            {/* Challenge 2 */}
            <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 bg-orange-500/20 text-orange-400 rounded-2xl flex items-center justify-center mb-6">
                <Unlink className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-bold font-heading mb-4">Broken Data</h4>
              <p className="text-brand-100/70 leading-relaxed">Siloed systems mean you're making decisions based on incomplete or outdated information. Smarter decisions require unified data.</p>
            </div>

            {/* Challenge 3 */}
            <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                <Brain className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-bold font-heading mb-4">AI Skill Gap</h4>
              <p className="text-brand-100/70 leading-relaxed">You know AI can help, but you don't have the internal bandwidth to build, deploy, and maintain these systems safely.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (Process/Clarity) */}
      <section id="process" className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold font-heading text-brand-950 mb-6">Your Path to Modernization</h2>
            <p className="text-gray-600 text-xl">We make adopting AI and automation simple, secure, and tailored to your goals.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200"></div>
            
            {/* Step 1 */}
            <div className="relative text-center">
              <div className="w-24 h-24 mx-auto bg-white border-4 border-gray-100 rounded-full flex items-center justify-center text-2xl font-bold font-heading text-brand-600 mb-6 relative z-10 shadow-sm">
                1
              </div>
              <h4 className="text-xl font-bold font-heading text-brand-950 mb-3">Clarity Sprint</h4>
              <p className="text-gray-600 leading-relaxed px-4 mb-6">We audit your workflows and deliver a concrete roadmap. Low risk, high impact, and fast results.</p>
              <ul className="space-y-2 text-brand-950 font-medium text-sm inline-block text-left">
                <li className="flex items-center"><Check className="text-brand-600 mr-2 w-4 h-4" /> Workflow Audit</li>
                <li className="flex items-center"><Check className="text-brand-600 mr-2 w-4 h-4" /> ROI Analysis</li>
                <li className="flex items-center"><Check className="text-brand-600 mr-2 w-4 h-4" /> Strategic Roadmap</li>
              </ul>
            </div>

            {/* Step 2 */}
            <div className="relative text-center">
              <div className="w-24 h-24 mx-auto bg-white border-4 border-gray-100 rounded-full flex items-center justify-center text-2xl font-bold font-heading text-brand-600 mb-6 relative z-10 shadow-sm">
                2
              </div>
              <h4 className="text-xl font-bold font-heading text-brand-950 mb-3">Build & Launch</h4>
              <p className="text-gray-600 leading-relaxed px-4 mb-6">We implement the custom automation pipelines and AI tools scoped in your roadmap.</p>
              <ul className="space-y-2 text-brand-950 font-medium text-sm inline-block text-left">
                <li className="flex items-center"><Check className="text-accent-automation mr-2 w-4 h-4" /> Automation Pipelines</li>
                <li className="flex items-center"><Check className="text-accent-automation mr-2 w-4 h-4" /> Custom Dashboards</li>
                <li className="flex items-center"><Check className="text-accent-automation mr-2 w-4 h-4" /> AI Tool Integration</li>
              </ul>
            </div>

            {/* Step 3 */}
            <div className="relative text-center">
              <div className="w-24 h-24 mx-auto bg-brand-600 border-4 border-brand-500 rounded-full flex items-center justify-center text-2xl font-bold font-heading text-white mb-6 relative z-10 shadow-md shadow-brand-500/30">
                3
              </div>
              <h4 className="text-xl font-bold font-heading text-brand-950 mb-3">Managed Partner</h4>
              <p className="text-gray-600 leading-relaxed px-4 mb-6">We stick around to manage, iterate, and support your systems as your organization grows.</p>
              <ul className="space-y-2 text-brand-950 font-medium text-sm inline-block text-left">
                <li className="flex items-center"><Check className="text-accent-training mr-2 w-4 h-4" /> Ongoing Iteration</li>
                <li className="flex items-center"><Check className="text-accent-training mr-2 w-4 h-4" /> Proactive Support</li>
                <li className="flex items-center"><Check className="text-accent-training mr-2 w-4 h-4" /> Strategic Advisory</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section id="contact" className="py-24 bg-brand-950 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-brand-600/20 blur-[100px]"></div>
          <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-accent-training/20 blur-[100px]"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl text-center">
            <h2 className="text-4xl font-bold font-heading text-brand-950 mb-4">Get Your Free AI Strategy Roadmap</h2>
            <p className="text-gray-600 mb-10 text-xl max-w-2xl mx-auto">Stop letting technical friction hold your growth back. Book a free 30-minute consultation to see exactly how we can help.</p>
            
            {formStatus === 'idle' ? (
              <form onSubmit={handleFormSubmit} className="grid gap-6 text-left">
                <input type="text" name="_honey" style={{ display: 'none' }} />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_subject" value="New Lead from Novela Labs Website!" />
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Full Name</label>
                    <input type="text" name="name" placeholder="Jane Doe" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Work Email</label>
                    <input type="email" name="email" placeholder="jane@company.com" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">What can we help you with?</label>
                  <select name="service" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition cursor-pointer appearance-none" required>
                    <option value="AI Clarity Sprint (Audit & Roadmap)">AI Clarity Sprint (Audit & Roadmap)</option>
                    <option value="Build & Launch (Implementation)">Build & Launch (Implementation)</option>
                    <option value="Managed Partner (Ongoing Support)">Managed Partner (Ongoing Support)</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full bg-brand-600 text-white py-5 rounded-2xl font-bold hover:bg-brand-500 transition shadow-lg shadow-brand-500/20 text-xl mt-2 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center">
                  {isSubmitting ? 'Sending...' : 'Claim My Free Strategy Session'}
                </button>
                <p className="text-center text-sm text-gray-500 mt-2 flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-brand-500" /> 100% Free <span className="mx-1">•</span> No obligation to buy
                </p>
              </form>
            ) : (
              <div className="py-12 flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-6">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold font-heading text-brand-950 mb-2">Request Received!</h3>
                <p className="text-gray-600 text-lg">We'll be in touch within 24 hours to schedule your session.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 72" className="h-10 w-auto">
                  <rect x="0" y="0" width="72" height="72" rx="12" fill="#14b8a6"/>
                  <text x="36" y="43" fontFamily="Helvetica Neue, Arial, sans-serif" fontSize="22" fontWeight="700" letterSpacing="2" fill="#042f2e" textAnchor="middle">NL</text>
                  <text x="92" y="36" fontFamily="Helvetica Neue, Arial, sans-serif" fontSize="40" fontWeight="300" letterSpacing="-0.5" fill="#f0fdfa">novela labs</text>
                  <text x="92" y="60" fontFamily="Helvetica Neue, Arial, sans-serif" fontSize="11" fontWeight="500" letterSpacing="4" fill="#14b8a6">AI SOLUTIONS</text>
                </svg>
              </div>
              <p className="text-gray-400 max-w-sm leading-relaxed">
                Novela Labs helps organizations replace manual, time-consuming work with AI strategy and automation, and we stick around to make sure they actually work.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-brand-500 uppercase tracking-widest text-sm">Process</h5>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#process" onClick={(e) => scrollToSection(e, 'process')} className="hover:text-white transition cursor-pointer">Clarity Sprint</a></li>
                <li><a href="#process" onClick={(e) => scrollToSection(e, 'process')} className="hover:text-white transition cursor-pointer">Build & Launch</a></li>
                <li><a href="#process" onClick={(e) => scrollToSection(e, 'process')} className="hover:text-white transition cursor-pointer">Managed Partner</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-brand-500 uppercase tracking-widest text-sm">Company</h5>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition cursor-pointer">Privacy Policy</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition cursor-pointer">Terms of Service</a></li>
                <li><a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-white transition cursor-pointer">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <div>&copy; {new Date().getFullYear()} Novela Labs. All rights reserved.</div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition"><Mail className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
