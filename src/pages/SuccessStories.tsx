import { GraduationCap, Trophy, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SuccessStories() {
  const stories = [
    {
      name: "Siphesihle Ndzabandzaba",
      achievement: "Professional Contract",
      destination: "Mbabane Swallows FC",
      quote: "George Quality Soccer didn't just teach me how to play; they taught me how to be a professional. The discipline I learned here is the reason I achieved my dream.",
      image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: Trophy
    },
    {
      name: "Lethuxolo Dlamini",
      achievement: "Athletic Scholarship",
      destination: "University of Pretoria, SA",
      quote: "The academy's focus on balancing education with football opened doors I never thought possible. I'm now studying engineering while playing university football.",
      image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: GraduationCap
    },
    {
      name: "Mzwandile Mamba",
      achievement: "National Team U20 Call-up",
      destination: "Eswatini National Youth Team",
      quote: "Wearing the national colors was a proud moment for me and the academy. The elite training environment prepared me for the international stage.",
      image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: Globe
    },
    {
      name: "Thandeka Dlamini",
      achievement: "Educational Excellence",
      destination: "BSc Computer Science Graduate",
      quote: "The discipline required on the pitch translates directly to the classroom. GQS emphasized education first, and it helped me achieve my academic goals alongside my football.",
      image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: GraduationCap
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-gqs-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Success Stories</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Celebrating the achievements of our players who have gone on to reach their full potential on and off the pitch.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16">
            {stories.map((story, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2 relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                    <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                  </div>
                  <div className={`absolute -bottom-6 ${idx % 2 !== 0 ? '-left-6' : '-right-6'} bg-white p-6 rounded-xl shadow-lg border border-gray-100 hidden md:block max-w-xs`}>
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center text-gqs-gold shrink-0">
                        <story.icon size={24} />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 font-medium">Next Step</div>
                        <div className="font-bold text-gqs-blue">{story.destination}</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="w-full md:w-1/2">
                  <div className="inline-flex items-center gap-2 text-gqs-gold font-bold uppercase tracking-wider text-sm mb-4">
                    <story.icon size={18} /> {story.achievement}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold font-heading text-gqs-blue mb-6">{story.name}</h2>
                  <div className="relative">
                    <span className="absolute -top-4 -left-4 text-6xl text-gray-200 font-serif leading-none tracking-tighter">"</span>
                    <p className="text-gray-600 text-lg md:text-xl leading-relaxed italic relative z-10 mb-8">
                      {story.quote}
                    </p>
                  </div>
                  <div className="md:hidden flex gap-4 items-center bg-white p-4 rounded-lg border border-gray-100 mb-8">
                    <div className="w-10 h-10 bg-yellow-50 rounded-full flex items-center justify-center text-gqs-gold shrink-0">
                      <story.icon size={20} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-medium tracking-wide uppercase">Next Step</div>
                      <div className="font-bold text-gqs-blue text-sm">{story.destination}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gqs-gold text-gqs-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-heading mb-6">Write Your Own Success Story</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto text-balance">
            With dedication, discipline, and the right coaching, your potential is limitless. Begin your journey with GQS today.
          </p>
          <Link to="/registration" className="bg-gqs-black text-white px-8 py-4 rounded font-bold hover:bg-gray-900 transition-colors inline-flex items-center gap-2">
            Apply to Join <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
