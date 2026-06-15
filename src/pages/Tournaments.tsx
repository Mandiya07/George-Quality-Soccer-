import { Trophy, Calendar, MapPin, Award } from 'lucide-react';

export default function Tournaments() {
  const upcomingTournaments = [
    {
      title: "Eswatini Youth Cup",
      date: "Nov 15-18, 2023",
      location: "Mbabane",
      ageGroups: "U14, U16",
      status: "Registration Open",
      image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Southern Africa Showcase",
      date: "Dec 05-10, 2023",
      location: "Johannesburg, SA",
      ageGroups: "U18 (Elite)",
      status: "Invited",
      image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  const pastTournaments = [
    {
      title: "Manzini Invitational",
      date: "Aug 2023",
      result: "Champions (U16)",
      award: "Best Player: Thabo M.",
      image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "National Spring Festival",
      date: "Sep 2023",
      result: "Runners-up (U14)",
      award: "Golden Glove: Bheki Z.",
      image: "https://images.unsplash.com/photo-1518605368461-1ee7e530263e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-gqs-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Tournaments</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Competing at the highest level locally and regionally to test our development against the best.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-20">
            <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-8 flex items-center gap-3">
              <Calendar className="text-gqs-gold" /> Upcoming Tournaments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcomingTournaments.map((tourney, idx) => (
                <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col sm:flex-row group cursor-pointer hover:shadow-md transition-shadow">
                  <div className="sm:w-2/5 aspect-video sm:aspect-auto overflow-hidden relative">
                    <img src={tourney.image} alt={tourney.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 left-2 bg-gqs-blue text-white text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded">
                      {tourney.status}
                    </div>
                  </div>
                  <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                    <h3 className="text-xl font-bold font-heading text-gqs-blue mb-2">{tourney.title}</h3>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-2"><Calendar size={14} className="text-gqs-gold" /> {tourney.date}</div>
                      <div className="flex items-center gap-2"><MapPin size={14} className="text-gqs-gold" /> {tourney.location}</div>
                      <div className="flex items-center gap-2"><Trophy size={14} className="text-gqs-gold" /> Categories: {tourney.ageGroups}</div>
                    </div>
                    <button className="text-sm font-bold text-gqs-blue hover:text-gqs-gold transition-colors text-left uppercase tracking-wider">
                      View Details &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-8 flex items-center gap-3">
              <Trophy className="text-gqs-gold" /> Past Glory & Results
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pastTournaments.map((tourney, idx) => (
                <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col sm:flex-row group">
                  <div className="sm:w-2/5 aspect-video sm:aspect-auto overflow-hidden relative">
                    <img src={tourney.image} alt={tourney.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100" />
                  </div>
                  <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                    <div className="text-xs text-gray-400 font-bold mb-1">{tourney.date}</div>
                    <h3 className="text-xl font-bold font-heading text-gqs-blue mb-2">{tourney.title}</h3>
                    <div className="inline-flex items-center gap-2 bg-yellow-50 text-gqs-gold font-bold px-3 py-1 rounded w-max mb-3 text-sm">
                      <Trophy size={16} /> {tourney.result}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Award size={16} className="text-gqs-blue" /> {tourney.award}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
