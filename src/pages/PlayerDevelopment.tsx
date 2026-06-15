import { Target, Activity, Brain, Users, Compass, Shield } from 'lucide-react';

export default function PlayerDevelopment() {
  const pillars = [
    {
      title: "Technical Development",
      icon: Target,
      color: "bg-blue-50 text-blue-600",
      content: "Mastery of the ball is the foundation of our methodology. We focus extensively on first touch, passing accuracy (short and long), dribbling in tight spaces, varied shooting techniques, and aerial control. Players execute thousands of touches per session to build muscle memory."
    },
    {
      title: "Tactical Development",
      icon: Compass,
      color: "bg-green-50 text-green-600",
      content: "Understanding the game is what separates good players from elite players. We teach spatial awareness, creating overloads, defensive organization, transitions (attack to defense and vice versa), playing out from the back, and adapting to different formations."
    },
    {
      title: "Physical Development",
      icon: Activity,
      color: "bg-red-50 text-red-600",
      content: "Modern football requires supreme athleticism. Our age-appropriate conditioning focuses on speed, agility, quickness (SAQ), core strength, stamina, balance, and coordination. We also emphasize injury prevention and proper recovery techniques."
    },
    {
      title: "Mental Development",
      icon: Brain,
      color: "bg-yellow-50 text-yellow-600",
      content: "The mind controls the body. We develop players who are resilient, focused, confident, and capable of handling pressure. We teach goal setting, visualization, emotional control during matches, and maintaining concentration when tired."
    },
    {
      title: "Social Development",
      icon: Users,
      color: "bg-purple-50 text-purple-600",
      content: "Football is a team sport played by individuals in a community. We emphasize teamwork, effective communication, emotional intelligence, empathy, respecting diversity, and building strong relationships with teammates and staff."
    },
    {
      title: "Leadership Development",
      icon: Shield,
      color: "bg-gqs-gold text-gqs-black",
      content: "We are grooming the next generation of leaders. Players learn to take responsibility, lead by example, motivate others, communicate effectively on the pitch, and represent the academy with pride."
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-r from-gqs-blue to-gray-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518605368461-1ee7e530263e?ixlib=rb-4.0.3')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Player Development Methodology</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Our comprehensive 6-pillar approach ensures that we develop the complete footballer, ready for the demands of the modern professional game.
          </p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${pillar.color} transition-transform group-hover:scale-110`}>
                  <pillar.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold font-heading text-gqs-blue mb-4">{pillar.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{pillar.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gqs-blue text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold font-heading mb-6">The GQS Standard</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              At George Quality Soccer, we don't just train players; we build them. Every session is meticulously planned to challenge players across multiple pillars simultaneously, combining physical output with tactical decision-making and technical execution under pressure.
            </p>
        </div>
      </section>

    </div>
  );
}
