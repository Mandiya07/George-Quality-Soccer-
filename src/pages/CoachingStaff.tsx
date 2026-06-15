import { Award, Briefcase, ChevronRight } from 'lucide-react';

export default function CoachingStaff() {
  const coaches = [
    {
      name: "George",
      position: "Founder & Head Coach",
      bio: "With over a decade of experience in youth development, George has dedicated his life to unlocking the potential of young footballers in Eswatini.",
      qualifications: ["CAF A License", "UEFA B License", "Sports Science Degree"],
      philosophy: "Technical excellence combined with strong character development creates not just good players, but great people.",
      image: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Sipho Dlamini",
      position: "Senior Assistant Coach / U18 Manager",
      bio: "Former professional player with 15 years as a defensive midfielder. Specializes in tactical awareness and defensive organization.",
      qualifications: ["CAF B License", "Performance Analysis Certificate"],
      philosophy: "Discipline and positioning are the foundation of any successful team.",
      image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "David Nkhata",
      position: "Goalkeeping Coach",
      bio: "An expert in modern goalkeeping techniques, focusing on distribution, shot-stopping, and command of the penalty area.",
      qualifications: ["FIFA Goalkeeping Certificate", "CAF C License"],
      philosophy: "The goalkeeper is the first attacker and the last defender.",
      image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Michael Gama",
      position: "Youth Development Coach (U14 & U12)",
      bio: "Passionate about grassroots football. Michael focuses on ball mastery, dribbling, and ensuring young players enjoy the game.",
      qualifications: ["CAF C License", "Grassroots Football Certificate"],
      philosophy: "Let them play, let them make mistakes, let them learn. Football must be fun first.",
      image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-gqs-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Our Coaching Staff</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Meet the dedicated, qualified professionals who guide our players on their development journey.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {coaches.map((coach, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col lg:flex-row">
                <div className="lg:w-1/3">
                  <img src={coach.image} alt={coach.name} className="w-full h-full object-cover min-h-[300px]" />
                </div>
                <div className="lg:w-2/3 p-8 lg:p-12 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 text-gqs-gold font-bold uppercase tracking-wider text-sm mb-2">
                    <Briefcase size={16} /> {coach.position}
                  </div>
                  <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-4">{coach.name}</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">{coach.bio}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="flex items-center gap-2 font-bold mb-4 text-gqs-blue">
                        <Award size={18} className="text-gqs-gold" /> Qualifications
                      </h4>
                      <ul className="space-y-2">
                        {coach.qualifications.map((qual, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <ChevronRight size={16} className="text-gqs-gold shrink-0 mt-0.5" /> {qual}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold mb-4 text-gqs-blue">Coaching Philosophy</h4>
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-sm text-gray-600 italic relative">
                        <span className="absolute -top-3 -left-2 text-4xl text-gray-300 font-serif leading-none">"</span>
                        <span className="relative z-10">{coach.philosophy}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
