import React, { useState, useEffect } from 'react';
import { Phone, Mail, Instagram, Send, Calendar, Clock, Sparkles, FolderLock, ListChecks } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BookingRequest } from '../types';

export default function Contact() {
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [formData, setFormData] = useState({
    eventName: '',
    venueName: '',
    date: '',
    expectedCrowd: '100-500',
    preferredGenre: 'EDM',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    message: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  // Load bookings from local storage
  useEffect(() => {
    const saved = localStorage.getItem('dj_redmouth_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing bookings', e);
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.contactName || !formData.contactPhone || !formData.eventName) return;

    const newBooking: BookingRequest = {
      id: Math.random().toString(36).substr(2, 9),
      eventName: formData.eventName,
      venueName: formData.venueName || 'To Be Announced',
      date: formData.date || new Date().toISOString().split('T')[0],
      expectedCrowd: formData.expectedCrowd,
      preferredGenre: formData.preferredGenre,
      contactName: formData.contactName,
      contactEmail: formData.contactEmail || 'no-email@provided.com',
      contactPhone: formData.contactPhone,
      message: formData.message,
      status: 'pending',
      createdAt: new Date().toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem('dj_redmouth_bookings', JSON.stringify(updated));

    setFormSubmitted(true);
    // Reset form fields
    setFormData({
      eventName: '',
      venueName: '',
      date: '',
      expectedCrowd: '100-500',
      preferredGenre: 'EDM',
      contactName: '',
      contactEmail: '',
      contactPhone: '',
      message: '',
    });

    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  const deleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem('dj_redmouth_bookings', JSON.stringify(updated));
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#08080a] relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-red mb-2 block">
            Booking & Contact
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none">
            RESERVE THE BEAT
          </h2>
          <p className="text-xs sm:text-sm font-mono text-gray-400 tracking-wider uppercase mt-3">
            Secure dates for club sets, private festivals, or senior audio-editing commissions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Contact & Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 rounded-full filter blur-xl pointer-events-none" />
              
              <h3 className="font-display font-black text-2xl text-white tracking-wide mb-6">
                DIRECT CHANNELS
              </h3>
              
              <div className="space-y-6">
                {/* Phone Contact */}
                <a
                  href="tel:0812949669"
                  className="flex items-center gap-5 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 group-hover:bg-brand-red text-brand-red group-hover:text-white flex items-center justify-center transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Hotline Booking</span>
                    <p className="font-display font-extrabold text-white text-lg tracking-wider">
                      081-294-9669
                    </p>
                  </div>
                </a>

                {/* Email Contact */}
                <a
                  href="mailto:dj.redmouth@gmail.com"
                  className="flex items-center gap-5 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 group-hover:bg-brand-red text-brand-red group-hover:text-white flex items-center justify-center transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Email Inbox</span>
                    <p className="font-display font-bold text-white text-base sm:text-lg truncate tracking-wide">
                      DJ.REDMOUTH@GMAIL.COM
                    </p>
                  </div>
                </a>

                {/* Instagram Handle */}
                <a
                  href="https://instagram.com/golfdj.redmouth"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-5 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 group-hover:bg-brand-red text-brand-red group-hover:text-white flex items-center justify-center transition-colors">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Instagram Feed</span>
                    <p className="font-display font-extrabold text-white text-base sm:text-lg tracking-wider">
                      @GOLFDJ.REDMOUTH
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Event Terms Badge */}
            <div className="glass-panel rounded-2xl p-6">
              <h4 className="font-display font-bold text-white text-sm mb-2 flex items-center gap-2">
                <Clock className="w-4.5 h-4.5 text-brand-red" />
                Booking Instructions
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                For weekend headliners or high-capacity events, please reserve at least 3-4 weeks in advance. Direct equipment rider requirements: Pioneer CDJ-2000NXS2 (x2) & DJM-900NXS2 or newer mixer set is standard.
              </p>
            </div>

            {/* Toggle dashboard client logs */}
            {bookings.length > 0 && (
              <button
                onClick={() => setShowDashboard(!showDashboard)}
                className="w-full py-3.5 px-5 rounded-xl bg-brand-gray/40 border border-white/10 hover:border-brand-red/30 text-xs font-mono font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <FolderLock className="w-4 h-4 text-brand-red" />
                {showDashboard ? 'Hide Booking Inquiries Log' : `View Booking Inquiries Log (${bookings.length})`}
              </button>
            )}
          </div>

          {/* Right Column: Interactive Request Form (7 cols) */}
          <div className="lg:col-span-7 glass-panel border border-white/15 p-6 sm:p-10 rounded-3xl relative">
            <h3 className="font-display font-black text-2xl text-white tracking-wide mb-6">
              RESERVATION INQUIRY
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Event Name */}
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Event / Club Name *</label>
                  <input
                    type="text"
                    name="eventName"
                    required
                    value={formData.eventName}
                    onChange={handleInputChange}
                    placeholder="e.g., Amnesia Fake Bass V"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all"
                  />
                </div>

                {/* Venue Name */}
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Venue / City Location</label>
                  <input
                    type="text"
                    name="venueName"
                    value={formData.venueName}
                    onChange={handleInputChange}
                    placeholder="e.g., Club Amnesia, Bangkok"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Event Date */}
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Date *</label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all"
                  />
                </div>

                {/* Expected Crowd */}
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Expected Crowd Size</label>
                  <select
                    name="expectedCrowd"
                    value={formData.expectedCrowd}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all"
                  >
                    <option value="Under 100">Under 100</option>
                    <option value="100-500">100 - 500 crowd</option>
                    <option value="500-1500">500 - 1,500 crowd</option>
                    <option value="1500+">1,500+ festival</option>
                  </select>
                </div>

                {/* Preferred Genre */}
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Primary Vibe Vibe</label>
                  <select
                    name="preferredGenre"
                    value={formData.preferredGenre}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all"
                  >
                    <option value="EDM">EDM Peak</option>
                    <option value="Basshouse">Bass House</option>
                    <option value="Hard Techno">Hard Techno</option>
                    <option value="Trance">Trance / Progressive</option>
                    <option value="Bounce">Bounce</option>
                    <option value="Multiple Genres">Full DJ Spectrum</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Contact Name */}
                <div className="sm:col-span-1">
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Contact Name *</label>
                  <input
                    type="text"
                    name="contactName"
                    required
                    value={formData.contactName}
                    onChange={handleInputChange}
                    placeholder="e.g., Organizer Jack"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all"
                  />
                </div>

                {/* Contact Email */}
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    placeholder="e.g., jack@eventpro.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all"
                  />
                </div>

                {/* Contact Phone */}
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="contactPhone"
                    required
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    placeholder="e.g., 089-XXXXXXX"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Additional Event Riders & Custom Requests</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tell us about the stage, sound setup, lighting, or specific editor deadlines requested..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all resize-none"
                />
              </div>

              {/* Submit CTA button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-brand-red hover:bg-brand-red/90 text-white font-bold tracking-wider uppercase text-sm shadow-xl shadow-brand-red/20 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Submit Reservation Request
              </button>

              {/* Submission Notification Toast */}
              <AnimatePresence>
                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-xs flex items-center gap-3.5 mt-4"
                  >
                    <Sparkles className="w-5 h-5 text-green-500 animate-bounce" />
                    <div>
                      <p className="font-bold">Booking Request Lodged Successfully!</p>
                      <p className="text-gray-400 mt-0.5">Your inquiry is logged and queued in the private Local Dashboard below.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </div>

        </div>

        {/* Persistent Inquiries Dashboard Logs */}
        <AnimatePresence>
          {showDashboard && bookings.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-12 glass-panel border border-white/15 rounded-3xl p-6 sm:p-8 overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-6">
                <ListChecks className="w-5 h-5 text-brand-red" />
                <h4 className="font-display font-extrabold text-lg text-white uppercase tracking-wider">
                  Queued Inquiries Manager (Local Database)
                </h4>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-mono text-xs text-gray-300">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-500 uppercase">
                      <th className="py-3 px-4">Event & Location</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Client Contact</th>
                      <th className="py-3 px-4">Details</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-white/5 hover:bg-[#14141a]/40 transition-colors">
                        <td className="py-4 px-4 font-sans">
                          <p className="font-bold text-white">{booking.eventName}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{booking.venueName}</p>
                        </td>
                        <td className="py-4 px-4 text-brand-red font-bold">
                          {booking.date}
                        </td>
                        <td className="py-4 px-4 font-sans">
                          <p className="font-semibold text-white">{booking.contactName}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{booking.contactPhone}</p>
                        </td>
                        <td className="py-4 px-4 text-gray-400">
                          <span className="text-white font-semibold">{booking.preferredGenre}</span> | {booking.expectedCrowd} cap
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-yellow-500/10 text-yellow-500 border border-yellow-500/25">
                            {booking.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button
                            onClick={() => deleteBooking(booking.id)}
                            className="text-xs font-bold text-red-500 hover:text-red-400 transition-colors cursor-pointer"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
