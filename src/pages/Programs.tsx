import { ArrowRight, Activity, Brain, Users, Shield, Zap, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Programs() {
  const ageCategories = [
    { age: 'Under 8', subtitle: 'Foundation', focus: 'Basic football skills, fun learning, coordination', color: 'bg-blue-50 border-blue-100 text-blue-800' },
    { age: 'Under 10', subtitle: 'Development', focus: 'Technical development, 1v1 skills, passing', color: 'bg-green-50 border-green-100 text-green-800' },
    { age: 'Under 12', subtitle: 'Progression', focus: 'Tactical awareness, small-sided games, positioning', color: 'bg-yellow-50 border-yellow-100 text-yellow-800' },
    { age: 'Under 14', subtitle: 'Competitive', focus: 'Competitive development, physical conditioning', color: 'bg-orange-50 border-orange-100 text-orange-800' },
    { age: 'Under 16', subtitle: 'Advanced', focus: 'Advanced football education, strategy, match analysis', color: 'bg-red-50 border-red-100 text-red-800' },
    { age: 'Under 18', subtitle: 'Elite', focus: 'Elite player preparation, professional trials readiness', color: 'bg-purple-50 border-purple-100 text-purple-800' },
  ];

  const trainingAreas = [
    { name: 'Ball Mastery', icon: Target, desc: 'Close control and comfort on the ball in tight spaces.' },
    { name: 'Passing', icon: Users, desc: 'Short, long, and progressive passing accuracy and vision.' },
    { name: 'Dribbling', icon: Zap, desc: '1v1 situations, taking players on, and maintaining possession.' },
    { name: 'Shooting', icon: Target, desc: 'Finishing techniques, shot accuracy, and composure.' },
    { name: 'Defending', icon: Shield, desc: 'Tackling, intercepting, pressing, and defensive organization.' },
    { name: 'Positioning', icon: Brain, desc: 'Spatial awareness supporting teammates and creating passing lanes.' },
    { name: 'Fitness', icon: Activity, desc: 'Speed, agility, stamina, endurance, and injury prevention.' },
    { name: 'Game Intelligence', icon: Brain, desc: 'Tactical understanding, decision making, and reading the game.' },
    { name: 'Leadership', icon: Shield, desc: 'Communication, taking responsibility, and motivating teammates.' },
    { name: 'Sports Psychology', icon: Brain, desc: 'Focus, resilience, emotional control, and handling pressure.' },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-r from-gqs-blue to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Academy Programs</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Structured developmental pathways tailored for every age group, designed to build complete footballers.
          </p>
        </div>
      </section>

      {/* Age Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-4">Age Categories</h2>
            <p className="text-gray-600">Our curriculum evolves as players grow, ensuring age-appropriate challenges and development goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ageCategories.map((category, idx) => (
              <div key={idx} className={`p-8 rounded-xl border ${category.color} bg-white shadow-sm flex flex-col h-full`}>
                <div className="mb-4">
                  <span className="text-sm font-bold tracking-wider uppercase opacity-70 mb-1 block">{category.subtitle}</span>
                  <h3 className="text-2xl font-bold font-heading">{category.age}</h3>
                </div>
                <div className="mt-auto">
                  <h4 className="text-sm font-semibold mb-2">Core Focus:</h4>
                  <p className="text-sm opacity-80">{category.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-4">Comprehensive Training Areas</h2>
            <p className="text-gray-600">We develop the complete player by focusing on technical, tactical, physical, and mental aspects of the game.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingAreas.map((area, idx) => (
              <div key={idx} className="flex gap-4 p-6 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="w-12 h-12 rounded-full bg-blue-50 text-gqs-blue flex items-center justify-center shrink-0">
                  <area.icon size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-heading text-gqs-blue mb-2">{area.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{area.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold font-heading text-gqs-blue mb-6">Ready to join our programs?</h2>
          <Link to="/registration" className="bg-gqs-gold text-gqs-black px-8 py-4 rounded-sm font-semibold hover:bg-yellow-500 transition-colors inline-flex items-center gap-2">
            Register Now <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}

