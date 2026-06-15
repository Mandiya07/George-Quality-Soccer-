import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Target, Trophy, Users, Shield, ArrowRight, Play, BookOpen, Crown, Calendar } from 'lucide-react';
import heroBackground from '../assets/images/hero_background_1781406282733.jpg';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroBackground} 
            alt="Young football players training at sunset" 
            className="w-full h-full object-cover opacity-50 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gqs-blue via-gqs-blue/70 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-white leading-tight mb-6">
              Developing Young People Into <span className="text-gqs-gold">Top Class Soccer Players</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
              Building future football stars through professional coaching, character development, education, and opportunity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/registration" className="bg-gqs-gold text-gqs-black px-8 py-4 rounded-sm font-semibold hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2">
                Join Our Academy <ChevronRight size={20} />
              </Link>
              <Link to="/about" className="bg-white/10 text-white backdrop-blur-sm border border-white/20 px-8 py-4 rounded-sm font-semibold hover:bg-white/20 transition-colors duration-300 flex items-center justify-center gap-2">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About GQS Segment */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block bg-blue-50 text-gqs-blue font-semibold px-4 py-2 rounded-full text-sm mb-6">
                About George Quality Soccer
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gqs-blue mb-6">
                More Than Just A Football Academy
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Located at Waterford Kamhlaba College UWCSA in Mbabane, Eswatini, George Quality Soccer is a premier youth football development organization. 
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We identify, nurture, train, mentor, and develop young players into elite footballers. We believe in holistic development, promoting discipline, leadership, education, teamwork, confidence, and positive life values alongside technical excellence.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gqs-blue/5 flex items-center justify-center shrink-0">
                    <Target className="text-gqs-gold" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gqs-blue text-sm">Our Mission</h4>
                    <p className="text-xs text-gray-500 mt-1">To develop elite footballers and leaders.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gqs-blue/5 flex items-center justify-center shrink-0">
                    <Shield className="text-gqs-gold" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gqs-blue text-sm">Core Values</h4>
                    <p className="text-xs text-gray-500 mt-1">Discipline, Integrity, Excellence.</p>
                  </div>
                </div>
              </div>
              <Link to="/about" className="font-medium text-gqs-blue hover:text-gqs-gold transition-colors inline-flex items-center gap-2 group">
                Read Our Story <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] rounded-xl overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Coach talking to players" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gqs-blue/20 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute bottom-6 left-6 right-6 bg-white p-6 rounded-lg shadow-xl translate-y-2 opacity-95 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gqs-gold flex items-center justify-center text-gqs-black shrink-0">
                      <Trophy size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gqs-blue text-lg">Elite Standard</h4>
                      <p className="text-sm text-gray-600">Professional coaching methodologies</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gqs-blue mb-4">Why Choose George Quality Soccer</h2>
            <p className="text-gray-600">Our comprehensive approach ensures every player reaches their maximum potential both on and off the pitch.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Users, title: 'Professional Coaching', desc: 'UEFA & CAF certified coaches with professional playing experience.' },
              { icon: Target, title: 'Technical Development', desc: 'Focus on perfect execution of foundational football skills.' },
              { icon: Crown, title: 'Character Building', desc: 'Instilling discipline, respect, and strong leadership qualities.' },
              { icon: BookOpen, title: 'Academic Support', desc: 'Balancing football excellence with educational achievements.' },
              { icon: Shield, title: 'Tactical Training', desc: 'Advanced understanding of game reading and spatial awareness.' },
              { icon: Trophy, title: 'Talent Exposure', desc: 'Direct pathways to professional clubs and scholarship programs.' }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
              >
                <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-gqs-blue transition-colors">
                  <feature.icon size={24} className="text-gqs-blue group-hover:text-gqs-gold transition-colors" />
                </div>
                <h3 className="text-xl font-bold font-heading text-gqs-blue mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Player Pathway */}
      <section className="py-24 bg-gqs-blue text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Player Development Pathway</h2>
            <p className="text-gray-300">A clear progression from grassroots to elite level football.</p>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-[50%] left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Foundation', age: 'U8 - U10', desc: 'Focus on fun, ball mastery, and basic coordination.' },
                { step: '02', title: 'Development', age: 'U12 - U14', desc: 'Technical refinement and basic tactical awareness.' },
                { step: '03', title: 'Advanced', age: 'U16', desc: 'Competitive mindset, physical conditioning, and strategy.' },
                { step: '04', title: 'Elite', age: 'U18', desc: 'Preparation for professional trials and scholarships.' }
              ].map((stage, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative z-10 bg-[#0a1730] p-8 mt-1 border border-white/5 rounded-lg hover:border-gqs-gold/30 transition-colors"
                >
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gqs-gold text-gqs-black font-bold font-heading text-xl flex items-center justify-center rounded-sm">
                    {stage.step}
                  </div>
                  <div className="mt-4">
                    <span className="text-gqs-gold text-xs font-semibold uppercase tracking-wider">{stage.age}</span>
                    <h3 className="text-xl font-bold font-heading mt-2 mb-3">{stage.title}</h3>
                    <p className="text-gray-400 text-sm">{stage.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gqs-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-gqs-black">
            {[
              { count: '150+', label: 'Registered Players' },
              { count: '1000+', label: 'Training Sessions' },
              { count: '50+', label: 'Scholarships Earned' },
              { count: '20+', label: 'Players Advanced' }
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl md:text-5xl font-bold font-heading mb-2">{stat.count}</div>
                <div className="font-semibold text-sm uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gqs-blue mb-4">What Our Community Says</h2>
            <p className="text-gray-600">Hear from players, parents, and community leaders about the impact of George Quality Soccer.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "GQS transformed my son's game completely. His tactical understanding and discipline have improved tremendously.", name: "Sipho Dlamini", role: "Parent" },
              { text: "The coaches here care about you as a person, not just a player. They've given me the confidence to pursue a professional career.", name: "Thabo M.", role: "U18 Player" },
              { text: "A vital institution in Mbabane providing outstanding footballing education and life skills to our young people.", name: "Local Community Leader", role: "Community" }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-xl border border-gray-100">
                <div className="flex text-gqs-gold mb-4">
                  {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="font-semibold text-gqs-blue">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    {/* Sponsors & Partners */}
      <section className="py-16 bg-gray-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Official Partners & Sponsors</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Placeholder logos for sponsors */}
            <div className="flex items-center gap-2 font-bold text-2xl text-gray-800">
              <Shield size={32} /> WATERFORD
            </div>
            <div className="flex items-center gap-2 font-bold text-2xl text-gray-800">
              <Trophy size={32} /> ESWATINI SPORTS
            </div>
            <div className="flex items-center gap-2 font-bold text-2xl text-gray-800">
              <Target size={32} /> PRO KITS
            </div>
          </div>
        </div>
      </section>

      {/* Latest News & Upcoming Events */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Latest News */}
            <div>
              <div className="flex justify-between items-end mb-8">
                <h2 className="text-3xl font-bold font-heading text-gqs-blue">Latest News</h2>
                <Link to="#" className="text-gqs-gold font-medium hover:text-gqs-blue transition-colors text-sm flex items-center gap-1">
                  View All <ArrowRight size={16} />
                </Link>
              </div>
              <div className="space-y-6">
                {[
                  { title: 'U16s Secure Victory in Regional Final', date: 'Oct 12, 2023', category: 'Match Report', img: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
                  { title: 'Three Academy Players Called Up to National Youth Team', date: 'Oct 05, 2023', category: 'Player Achievements', img: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
                  { title: 'New Training Facilities Upgraded at Waterford Kamhlaba', date: 'Sep 28, 2023', category: 'Academy Updates', img: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
                ].map((news, idx) => (
                  <div key={idx} className="flex gap-4 group cursor-pointer">
                    <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
                      <img src={news.img} alt={news.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="flex gap-3 mb-1">
                        <span className="text-xs font-bold text-gqs-gold">{news.category}</span>
                        <span className="text-xs text-gray-500">{news.date}</span>
                      </div>
                      <h3 className="font-bold font-heading text-gqs-blue text-lg group-hover:text-gqs-gold transition-colors line-clamp-2">{news.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div>
              <div className="flex justify-between items-end mb-8">
                <h2 className="text-3xl font-bold font-heading text-gqs-blue">Upcoming Events</h2>
                <Link to="#" className="text-gqs-gold font-medium hover:text-gqs-blue transition-colors text-sm flex items-center gap-1">
                  Calendar <ArrowRight size={16} />
                </Link>
              </div>
              <div className="space-y-4">
                {[
                  { day: '24', month: 'OCT', title: 'Open Tryouts: Under 12s & Under 14s', time: '14:00 - 17:00', type: 'Trials' },
                  { day: '30', month: 'OCT', title: 'End of Season Awards Ceremony', time: '18:00 - 21:00', type: 'Community' },
                  { day: '05', month: 'NOV', title: 'Elite Pre-Season Camp Begins', time: '09:00 - 12:00', type: 'Camps' },
                  { day: '12', month: 'NOV', title: 'Mbabane Youth Tournament (U16 & U18)', time: 'All Day', type: 'Tournament' }
                ].map((event, idx) => (
                  <div key={idx} className="flex border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-gray-50">
                    <div className="bg-gqs-blue text-white w-20 flex flex-col items-center justify-center p-3 shrink-0">
                      <span className="text-xs font-bold tracking-wider">{event.month}</span>
                      <span className="text-2xl font-bold font-heading text-gqs-gold leading-none mt-1">{event.day}</span>
                    </div>
                    <div className="p-4 flex-grow flex flex-col justify-center">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-gqs-blue leading-tight pr-4">{event.title}</h3>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-200 px-2 py-0.5 rounded-sm shrink-0">{event.type}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                        <Calendar size={14} className="text-gqs-gold" /> {event.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA / Trial Banner */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gqs-gold"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-gqs-black mb-6">Ready to Take the Next Step?</h2>
          <p className="text-gqs-black/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-medium">
            Join the premier football academy in Eswatini. Places are limited for the upcoming season.
          </p>
          <Link to="/registration" className="bg-gqs-black text-white px-10 py-4 rounded-sm font-bold text-lg hover:bg-gray-900 transition-colors inline-flex items-center gap-2">
            Register For Tryouts <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
