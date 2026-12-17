'use client';

import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Loader2, Star } from 'lucide-react';
import Mascot from '../components/Mascot';
import { encodeNtfyHeader } from '../lib/ntfy';

const ContactPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', address: '', service: '', message: '' });

  useEffect(() => {
    document.documentElement.classList.add('js-animations');
    const els = document.querySelectorAll('.animate-on-scroll');
    const reveal = () => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
          el.classList.add('animate-visible');
        }
      });
    };
    reveal();
    window.addEventListener('scroll', reveal, { passive: true });
    return () => window.removeEventListener('scroll', reveal);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      // Send to Web3Forms via FormData (no preflight, simple request — works around CORS)
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) throw new Error('Online quotes are unavailable. Please call us directly.');

      const fd = new FormData();
      fd.append('access_key', accessKey);
      fd.append('subject', `New Quote Request from ${formData.name}${formData.service ? ` — ${formData.service}` : ''}`);
      fd.append('from_name', "Jacobs Lawncare Doctors Website");
      fd.append('botcheck', '');
      fd.append('name', formData.name);
      fd.append('phone', formData.phone);
      fd.append('email', formData.email);
      fd.append('address', formData.address);
      fd.append('service', formData.service);
      fd.append('message', formData.message);
      const web3Promise = fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });

      // Push notification to client's phone via ntfy.sh (non-blocking)
      const notifyBody = [
        `Name: ${formData.name}`,
        `Phone: ${formData.phone}`,
        formData.email ? `Email: ${formData.email}` : '',
        formData.address ? `Address: ${formData.address}` : '',
        formData.service ? `Service: ${formData.service}` : '',
        formData.message ? `Message: ${formData.message}` : '',
      ].filter(Boolean).join('\n');

      const topic = process.env.NEXT_PUBLIC_NTFY_TOPIC;
      const ntfyPromise = topic ? fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
        method: 'POST',
        headers: {
          Title: encodeNtfyHeader(`New Quote: ${formData.name}${formData.service ? ` - ${formData.service}` : ''}`),
          Tags: 'moneybag',
          Priority: '4',
          Actions: encodeNtfyHeader(`view, Call ${formData.phone}, tel:${formData.phone.replace(/\D/g, '')}`),
        },
        body: notifyBody,
      }).catch(() => {}) : Promise.resolve();

      const [res] = await Promise.all([web3Promise, ntfyPromise]);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Something went wrong.');

      setIsSubmitted(true);
      setFormData({ name: '', phone: '', email: '', address: '', service: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 6000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send. Please call us directly.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '757-298-6757', href: 'tel:+17572986757' },
    { icon: Mail, label: 'Email', value: 'Jacobslawncaredoctors@gmail.com', href: 'mailto:Jacobslawncaredoctors@gmail.com' },
    { icon: Clock, label: 'Hours', value: 'Mon-Fri 8am-5pm - Sat & Sun: Closed' },
    { icon: MapPin, label: 'Service Area', value: 'Newport News, Hampton and Yorktown, VA' },
  ];

  const serviceOptions = ['Lawn Mowing', 'Landscaping', 'Hardscaping', 'Lawn Care', 'Property Cleanup', 'Snow Removal', 'Other'];
  const neighborhoods = ['Denbigh', 'Warwick', 'Deep Creek', 'Menchville', 'Hilton Village', 'Lee Hall', 'City Center'];

  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-forest overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1558904541-efa843a96f01" alt="Lawn care background" className="w-full h-full object-cover opacity-20" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/50 to-forest" />
        </div>
        <div className="relative z-10 section-padding max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream font-bold mb-6">Get Your <span className="text-gold">Free Estimate</span></h1>
          <p className="text-cream/80 text-lg sm:text-xl max-w-2xl mx-auto">Ready to transform your yard? Contact us today and we will get back to you within one business day.</p>
        </div>
      </section>

      <section className="relative py-20 lg:py-32 bg-cream">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-xl border border-forest/10 animate-on-scroll animate-slide-up">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6"><CheckCircle className="w-10 h-10 text-green-600" /></div>
                  <h3 className="font-serif text-3xl text-forest font-bold mb-4">Thank You!</h3>
                  <p className="text-forest/70 text-lg max-w-md">We have received your message and will get back to you within one business day.</p>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-3xl text-forest font-bold mb-2">Request a Free Quote</h2>
                  <p className="text-forest/60 mb-8">Fill out the form below and we will contact you shortly.</p>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-forest font-medium mb-2">Name *</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-forest/20 text-forest placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none" placeholder="John Smith" />
                      </div>
                      <div>
                        <label className="block text-forest font-medium mb-2">Phone *</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-forest/20 text-forest placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none" placeholder="(757) 555-0000" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-forest font-medium mb-2">Email</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-forest/20 text-forest placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-forest font-medium mb-2">Address</label>
                      <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-forest/20 text-forest placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none" placeholder="123 Main St, Newport News, VA" />
                    </div>
                    <div>
                      <label className="block text-forest font-medium mb-2">Service Needed</label>
                      <select name="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-forest/20 text-forest focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none">
                        <option value="">Select a service</option>
                        {serviceOptions.map((opt, i) => (<option key={i} value={opt}>{opt}</option>))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-forest font-medium mb-2">Message</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded-xl border border-forest/20 text-forest placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all outline-none resize-none" placeholder="Tell us about your project..." />
                    </div>
                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                        {error}
                      </div>
                    )}
                    <button type="submit" disabled={isLoading} className="w-full bg-forest text-cream py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-forest-light transition-colors disabled:opacity-70">
                      {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</> : <><Send className="w-5 h-5" /> Send Message</>}
                    </button>
                  </form>
                </>
              )}
            </div>

            <div className="space-y-8 animate-on-scroll animate-slide-up" style={{ transitionDelay: '0.15s' }}>
              <div className="bg-gold/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-gold/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center"><Mascot variant="waving" size="sm" /></div>
                  <div><h3 className="font-serif text-2xl text-forest font-bold">Contact Info</h3><p className="text-forest/60 text-sm">We are here to help!</p></div>
                </div>
                <div className="space-y-4">
                  {contactInfo.map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl">
                      <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-gold" /></div>
                      <div>
                        <span className="text-forest/50 text-xs uppercase tracking-wide block">{item.label}</span>
                        {item.href ? <a href={item.href} className="text-forest font-medium hover:text-gold transition-colors break-all sm:break-normal text-sm sm:text-base">{item.value}</a> : <p className="text-forest font-medium text-sm sm:text-base">{item.value}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-lg border border-forest/10">
                <h3 className="font-serif text-xl text-forest font-bold mb-4">Neighborhoods We Serve</h3>
                <div className="grid grid-cols-2 gap-2">
                  {neighborhoods.map((area, i) => (<div key={i} className="flex items-center gap-2 text-forest/70 text-sm"><div className="w-2 h-2 bg-gold rounded-full" />{area}</div>))}
                </div>
              </div>

              <div className="bg-forest rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-cream">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (<Star key={i} className="w-5 h-5 fill-gold text-gold" />))}
                </div>
                <p className="text-cream/90 italic mb-4">Jacobs team transformed our backyard completely. Professional, reliable, and great attention to detail!</p>
                <p className="text-gold font-semibold">- Sarah M., Newport News</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
