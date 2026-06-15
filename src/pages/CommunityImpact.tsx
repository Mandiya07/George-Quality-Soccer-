import { Heart, BookOpen, HandHeart, Users } from 'lucide-react';

export default function CommunityImpact() {
  const initiatives = [
    {
      title: "Youth Development Programs",
      icon: Users,
      desc: "Providing safe spaces and structured activities for youth in the Mbabane area, keeping them engaged in positive, goal-oriented pursuits and away from negative influences."
    },
    {
      title: "Educational Support",
      icon: BookOpen,
      desc: "Our 'Books before Boots' initiative ensures players maintain academic standards. We partner with local tutors to provide homework support before training sessions."
    },
    {
      title: "Community Outreach",
      icon: HandHeart,
      desc: "Regular community service days where our academy players and staff give back by cleaning public parks, visiting local hospitals, and assisting the elderly."
    },
    {
      title: "Volunteer Programs",
      icon: Heart,
      desc: "We actively train young adults in the community to become assistant coaches, referees, and administrative volunteers, providing them with valuable life skills and work experience."
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-gqs-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Community Impact</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Football is our tool; community transformation is our goal. See how George Quality Soccer makes a difference beyond the touchline.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-6">More Than A Game</h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                At George Quality Soccer, we recognize our responsibility to the community that supports us. We believe that a football academy should be a pillar of the community, driving positive social change.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg mb-8">
                By instilling our core values of discipline, respect, and integrity into our players, we are actively shaping the future leaders, fathers, and citizens of Eswatini.
              </p>
              <div className="flex gap-8 border-t border-gray-100 pt-8 mt-8">
                <div>
                  <div className="text-4xl font-bold font-heading text-gqs-gold mb-1">500+</div>
                  <div className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Youth Reached</div>
                </div>
                <div>
                  <div className="text-4xl font-bold font-heading text-gqs-gold mb-1">50+</div>
                  <div className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Volunteers</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Community 1" className="w-full h-48 object-cover rounded-xl mt-8" />
              <img src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Community 2" className="w-full h-48 object-cover rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-4">Our Social Initiatives</h2>
            <p className="text-gray-600">The structured programs through which we deliver value back to our community.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {initiatives.map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex gap-6 hover:border-gqs-gold/30 transition-colors">
                <div className="w-14 h-14 bg-blue-50 text-gqs-blue rounded-full flex items-center justify-center shrink-0">
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-gqs-blue mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
