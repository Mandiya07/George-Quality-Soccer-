import { Target, Shield, CheckCircle, Award } from 'lucide-react';

export default function About() {
  const coreValues = [
    { title: 'Discipline', desc: 'The foundation of all success, both on the pitch and in life.' },
    { title: 'Excellence', desc: 'Striving for the highest quality in every pass, every drill, and every match.' },
    { title: 'Respect', desc: 'Treating coaches, teammates, opponents, and officials with dignity.' },
    { title: 'Teamwork', desc: 'Understanding that the group is always stronger than the individual.' },
    { title: 'Leadership', desc: 'Developing the confidence to guide and inspire others.' },
    { title: 'Integrity', desc: 'Doing the right thing, even when no one is watching.' },
    { title: 'Commitment', desc: 'Dedication to the process of continuous improvement.' }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gqs-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">About George Quality Soccer</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Discover our history, our philosophy, and the team dedicated to developing the next generation of football stars in Eswatini.
          </p>
        </div>
      </section>

      {/* History & Objectives */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-6">Our History</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                <p>
                  George Quality Soccer (GQS) was established with a singular vision: to create a nurturing environment where young talent could flourish under professional guidance. 
                </p>
                <p>
                  Starting as a small community initiative in Mbabane, we recognized a critical gap in structured youth football development in Eswatini. Over the years, GQS has evolved into a premier academy housed at Waterford Kamhlaba College UWCSA, providing unparalleled facilities and coaching methodologies to aspiring footballers.
                </p>
                <p>
                  Today, we are proud to have touched the lives of hundreds of young athletes, helping them secure scholarships and professional contracts, while instilling lifelong values.
                </p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold font-heading text-gqs-blue mb-6">Our Objectives</h2>
              <ul className="space-y-4">
                {[
                  "To provide world-class football training and education.",
                  "To secure academic and athletic scholarships for our promising talents.",
                  "To create direct pathways to professional football clubs locally and internationally.",
                  "To instill discipline, respect, and leadership qualities in every player.",
                  "To positively impact the community through the beautiful game."
                ].map((objective, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="w-8 h-8 rounded bg-yellow-50 text-gqs-gold flex items-center justify-center shrink-0 border border-yellow-100">
                      <span className="font-bold">{idx + 1}</span>
                    </div>
                    <p className="text-gray-600 text-lg leading-relaxed pt-1">{objective}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gray-50 p-10 rounded-xl border border-gray-100">
              <div className="w-14 h-14 bg-blue-100 text-gqs-blue rounded-full items-center justify-center flex mb-6">
                <Target size={28} />
              </div>
              <h3 className="text-2xl font-bold font-heading text-gqs-blue mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                To identify, nurture, train, mentor, and develop young football players into elite footballers while promoting discipline, leadership, education, teamwork, confidence, and positive life values.
              </p>
            </div>
            <div className="bg-gray-50 p-10 rounded-xl border border-gray-100">
              <div className="w-14 h-14 bg-yellow-50 text-gqs-gold rounded-full items-center justify-center flex mb-6">
                <Shield size={28} />
              </div>
              <h3 className="text-2xl font-bold font-heading text-gqs-blue mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the premier youth football development academy in Southern Africa, recognized for producing technically superior players of strong character who excel both on and off the pitch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gqs-blue mb-4">Our Core Values</h2>
            <p className="text-gray-600">The principles that guide everything we do at George Quality Soccer.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {coreValues.map((value, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="text-gqs-gold" size={20} />
                  <h4 className="font-bold text-gqs-blue text-lg">{value.title}</h4>
                </div>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coach Profile */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gqs-blue text-white rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <img 
                  src="https://images.unsplash.com/photo-1577223625816-7546f13df25d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Head Coach" 
                  className="w-full h-full object-cover min-h-[400px]"
                />
              </div>
              <div className="lg:col-span-3 p-10 md:p-14 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 w-max">
                  <Award size={14} className="text-gqs-gold" />
                  Founder & Head Coach
                </div>
                <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">George</h2>
                <div className="w-12 h-1 bg-gqs-gold mb-6"></div>
                <p className="text-gray-300 leading-relaxed mb-6">
                  With years of experience in youth football development, George founded GQS with a singular vision: to unlock the potential of young athletes in Eswatini. 
                  His coaching philosophy centers on technical excellence, tactical intelligence, and most importantly, character building.
                </p>
                <div className="space-y-3 mt-4 text-sm text-gray-300">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gqs-gold"></div>
                    <span>Certified Professional Football Coach</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gqs-gold"></div>
                    <span>Over 10 years of youth development experience</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gqs-gold"></div>
                    <span>Specialist in technical player development</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

