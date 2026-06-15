import { Handshake, Megaphone, Users, Award, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Sponsorship() {
  const packages = [
    { name: 'Bronze', price: 'E 5,000 /yr', color: 'bg-[#cd7f32] text-white', icon: Shield, features: ['Logo on website', 'Mention in monthly newsletter', 'Social media shoutout (1/yr)', 'Framed team photo'] },
    { name: 'Silver', price: 'E 10,000 /yr', color: 'bg-gray-300 text-gray-900', icon: Award, features: ['Bronze features +', 'Small logo on training kits', 'Banner at training ground', 'Social media shoutout (2/yr)'] },
    { name: 'Gold', price: 'E 25,000 /yr', color: 'bg-gqs-gold text-gqs-black', icon: Award, features: ['Silver features +', 'Large logo on match kits', 'VIP access to academy matches', 'Dedicated social media campaign'] },
    { name: 'Platinum', price: 'E 50,000+ /yr', color: 'bg-gqs-blue text-white', icon: Handshake, features: ['Gold features +', 'Main front shirt sponsor', 'Title sponsor for academy tournament', 'Player appearance at corporate event', 'Custom activation campaign'] },
  ];

  return (
    <div className="w-full">
      <section className="bg-gqs-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Partner With Us</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Invest in the future of Eswatini youth. Support George Quality Soccer and gain brand visibility while making a real community impact.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-6">Why Sponsor George Quality Soccer?</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                As a sponsor of George Quality Soccer, you're not just buying advertising space; you're investing in the holistic development of young people in Eswatini. 
              </p>
              <div className="space-y-6 mt-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-gqs-blue flex items-center justify-center shrink-0">
                    <Users size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gqs-blue h4">Community Impact</h3>
                    <p className="text-gray-600 text-sm">Directly support youth development, keeping young people engaged in positive activities.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-gqs-blue flex items-center justify-center shrink-0">
                    <Megaphone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gqs-blue h4">Brand Visibility</h3>
                    <p className="text-gray-600 text-sm">Expose your brand to thousands of parents, players, and spectators locally and online.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-lg h-96">
              <img src="https://images.unsplash.com/photo-1574629810360-7efbb1925846?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Team celebrating" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-4">Sponsorship Packages</h2>
            <p className="text-gray-600">Choose the level of support that best fits your organization's goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
                <div className={`${pkg.color} p-6 text-center`}>
                  <pkg.icon size={32} className="mx-auto mb-3 opacity-90" />
                  <h3 className="text-2xl font-bold font-heading mb-1">{pkg.name}</h3>
                  <div className="text-sm opacity-90 font-medium">{pkg.price}</div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <ul className="space-y-3 mb-6 flex-grow">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-gqs-gold font-bold">•</span> {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="block text-center w-full py-2 bg-gray-50 border border-gray-200 text-gqs-blue font-semibold rounded hover:bg-gqs-blue hover:text-white transition-colors">
                    Inquire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
