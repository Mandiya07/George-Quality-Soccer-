import { useState } from 'react';
import { ChevronLeft, Users, CheckCircle, XCircle, MinusCircle, User, Award, Activity } from 'lucide-react';

type MatchResult = {
  date: string;
  opponent: string;
  result: 'W' | 'D' | 'L';
  score: string;
};

type Player = {
  number: number;
  name: string;
  position: string;
};

type TeamData = {
  id: string;
  age: string;
  coach: string;
  playersCount: number;
  trainingDays: string;
  image: string;
  stats: { played: number; won: number; drawn: number; lost: number; gf: number; ga: number };
  results: MatchResult[];
  roster: Player[];
};

export default function Teams() {
  const [selectedTeam, setSelectedTeam] = useState<TeamData | null>(null);

  const generateRoster = (startNum: number) => [
    { number: 1, name: 'Siphesihle Ndzabandzaba', position: 'Goalkeeper' },
    { number: 2, name: 'Lungelo Dlamini', position: 'Defender' },
    { number: 3, name: 'Sanele Nxumalo', position: 'Defender' },
    { number: 4, name: 'Simphiwe Magagula', position: 'Defender' },
    { number: 5, name: 'Ndumiso Mthembu', position: 'Defender' },
    { number: 6, name: 'Vusi Tsabedze', position: 'Midfielder' },
    { number: 8, name: 'Sandile Zwane', position: 'Midfielder' },
    { number: 10, name: 'Sibusiso Dlamini', position: 'Midfielder' },
    { number: 7, name: 'Sipho Hlanze', position: 'Forward' },
    { number: 9, name: 'Thabo Mngomezulu', position: 'Forward' },
    { number: 11, name: 'Lethuxolo Dlamini', position: 'Forward' },
  ].map(p => ({ ...p, number: p.number + startNum }));

  const teams: TeamData[] = [
    { 
      id: 'u18',
      age: 'Under 18', 
      coach: 'George', 
      playersCount: 25, 
      trainingDays: 'Mon, Wed, Fri',
      image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      stats: { played: 14, won: 10, drawn: 3, lost: 1, gf: 32, ga: 11 },
      results: [
        { date: 'Oct 15, 2023', opponent: 'Highlanders Youth', result: 'W', score: '3-1' },
        { date: 'Oct 01, 2023', opponent: 'Leopard Youth', result: 'D', score: '2-2' },
        { date: 'Sep 24, 2023', opponent: 'Swallows Academy', result: 'W', score: '1-0' },
        { date: 'Sep 10, 2023', opponent: 'Wanderers Juniors', result: 'W', score: '4-0' },
      ],
      roster: [
        { number: 1, name: 'Bheki Zwane', position: 'Goalkeeper' },
        { number: 4, name: 'Simphiwe Magagula', position: 'Defender' },
        { number: 5, name: 'Ndumiso Mthembu', position: 'Defender' },
        { number: 2, name: 'Lungelo Dlamini', position: 'Defender' },
        { number: 3, name: 'Sanele Nxumalo', position: 'Defender' },
        { number: 6, name: 'Vusi Tsabedze', position: 'Midfielder' },
        { number: 8, name: 'Muzi Ndlovu', position: 'Midfielder' },
        { number: 10, name: 'Sibusiso Dlamini', position: 'Midfielder' },
        { number: 7, name: 'Sipho Hlanze', position: 'Forward' },
        { number: 9, name: 'Thabo Mngomezulu', position: 'Forward' },
        { number: 11, name: 'Lethuxolo Dlamini', position: 'Forward' },
        { number: 14, name: 'Phiwayinkosi Dlamini', position: 'Midfielder' },
      ]
    },
    { 
      id: 'u16',
      age: 'Under 16', 
      coach: 'Sipho Dlamini', 
      playersCount: 22, 
      trainingDays: 'Tue, Thu, Sat',
      image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      stats: { played: 12, won: 8, drawn: 2, lost: 2, gf: 24, ga: 14 },
      results: [
        { date: 'Oct 12, 2023', opponent: 'Mbabane City Juniors', result: 'W', score: '2-0' },
        { date: 'Oct 05, 2023', opponent: 'Green Mamba Youth', result: 'W', score: '3-1' },
        { date: 'Sep 28, 2023', opponent: 'Royal Leopards U16', result: 'L', score: '0-1' },
      ],
      roster: generateRoster(1)
    },
    { 
      id: 'u14',
      age: 'Under 14', 
      coach: 'Michael Gama', 
      playersCount: 24, 
      trainingDays: 'Mon, Wed, Fri',
      image: 'https://images.unsplash.com/photo-1518605368461-1ee7e530263e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      stats: { played: 10, won: 6, drawn: 3, lost: 1, gf: 18, ga: 8 },
      results: [
        { date: 'Oct 08, 2023', opponent: 'Buffaloes Academy', result: 'D', score: '1-1' },
        { date: 'Oct 01, 2023', opponent: 'Wanderers Juniors', result: 'W', score: '2-0' },
        { date: 'Sep 24, 2023', opponent: 'Midas City Youth', result: 'W', score: '3-2' },
      ],
      roster: generateRoster(2)
    },
    { 
      id: 'u12',
      age: 'Under 12', 
      coach: 'Michael Gama', 
      playersCount: 22, 
      trainingDays: 'Tue, Thu',
      image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      stats: { played: 8, won: 5, drawn: 1, lost: 2, gf: 15, ga: 10 },
      results: [
        { date: 'Oct 01, 2023', opponent: 'Eagles Development', result: 'L', score: '1-2' },
        { date: 'Sep 17, 2023', opponent: 'Swallows Academy', result: 'W', score: '3-1' },
      ],
      roster: generateRoster(3)
    },
    { 
      id: 'u10',
      age: 'Under 10', 
      coach: 'David Nkhata', 
      playersCount: 18, 
      trainingDays: 'Wed, Sat',
      image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      stats: { played: 6, won: 4, drawn: 1, lost: 1, gf: 22, ga: 12 },
      results: [
        { date: 'Sep 30, 2023', opponent: 'Junior Stars', result: 'W', score: '5-2' },
        { date: 'Sep 16, 2023', opponent: 'Tiny Tots FA', result: 'D', score: '3-3' },
      ],
      roster: generateRoster(4)
    },
  ];

  if (selectedTeam) {
    return (
      <div className="w-full bg-gray-50 min-h-screen">
        <div className="bg-gqs-blue text-white py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <button 
              onClick={() => setSelectedTeam(null)}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-8 text-sm font-medium"
            >
              <ChevronLeft size={16} /> Back to Teams
            </button>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl overflow-hidden border-4 border-white/10 shrink-0">
                <img src={selectedTeam.image} alt={selectedTeam.age} className="w-full h-full object-cover" />
              </div>
              <div className="text-center md:text-left flex-grow">
                <h1 className="text-4xl md:text-5xl font-bold font-heading mb-2">{selectedTeam.age} Squad</h1>
                <p className="text-xl text-gqs-gold font-bold mb-6">Head Coach: {selectedTeam.coach}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                    <span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">Squad Size</span>
                    <span className="font-bold flex items-center gap-2"><Users size={16} className="text-gqs-gold" /> {selectedTeam.playersCount}</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                    <span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">Training</span>
                    <span className="font-bold flex items-center gap-2"><Activity size={16} className="text-gqs-gold" /> {selectedTeam.trainingDays}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Stats & Results */}
            <div className="lg:col-span-1 space-y-8">
              
              {/* Season Statistics */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-bold font-heading text-gqs-blue mb-6 flex items-center gap-2">
                  <Award className="text-gqs-gold" size={20} /> Season Statistics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-gqs-blue">{selectedTeam.stats.played}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Played</span>
                  </div>
                  <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-green-600">{selectedTeam.stats.won}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Won</span>
                  </div>
                  <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-gray-600">{selectedTeam.stats.drawn}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Drawn</span>
                  </div>
                  <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-red-600">{selectedTeam.stats.lost}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Lost</span>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg text-center col-span-2 flex justify-between items-center px-8">
                    <div>
                      <span className="block text-xl font-bold text-gqs-blue">{selectedTeam.stats.gf}</span>
                      <span className="text-xs text-blue-600/80 uppercase tracking-wider font-semibold">Goals For</span>
                    </div>
                    <div className="text-2xl text-blue-200">/</div>
                    <div>
                      <span className="block text-xl font-bold text-gqs-blue">{selectedTeam.stats.ga}</span>
                      <span className="text-xs text-blue-600/80 uppercase tracking-wider font-semibold">Goals Ag</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Results */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-bold font-heading text-gqs-blue mb-6 flex items-center gap-2">
                  <Activity className="text-gqs-gold" size={20} /> Recent Results
                </h3>
                <div className="space-y-4">
                  {selectedTeam.results.map((res, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        res.result === 'W' ? 'bg-green-100 text-green-600' :
                        res.result === 'D' ? 'bg-gray-200 text-gray-600' :
                        'bg-red-100 text-red-600'
                      }`}>
                        {res.result === 'W' ? <CheckCircle size={20} /> : res.result === 'D' ? <MinusCircle size={20} /> : <XCircle size={20} />}
                      </div>
                      <div className="flex-grow">
                        <div className="text-xs text-gray-500 font-medium mb-0.5">{res.date}</div>
                        <div className="font-bold text-sm text-gray-800 line-clamp-1">{res.opponent}</div>
                      </div>
                      <div className="font-bold font-heading text-lg text-gqs-blue shrink-0">
                        {res.score}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Player Roster */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h3 className="text-2xl font-bold font-heading text-gqs-blue mb-8 flex items-center gap-2 border-b border-gray-100 pb-4">
                  <User className="text-gqs-gold" size={24} /> Official Roster
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedTeam.roster.sort((a,b) => a.number - b.number).map((player, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-100 hover:border-gqs-blue/30 transition-colors">
                      <div className="w-10 h-10 bg-white border border-gray-200 rounded text-gqs-blue font-bold font-heading flex items-center justify-center text-lg shrink-0">
                        {player.number}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">{player.name}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest mt-0.5">{player.position}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gqs-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Our Teams</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Meet the squads representing George Quality Soccer across all competitive age groups.
          </p>
        </div>
      </section>

      {/* Teams Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teams.map((team, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col h-full">
                <div className="h-56 overflow-hidden relative shrink-0">
                  <div className="absolute inset-0 bg-gqs-blue/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src={team.image} 
                    alt={`${team.age} Team`} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-gqs-gold text-gqs-black font-bold font-heading px-3 py-1 rounded-sm z-20">
                    {team.age}
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold font-heading text-gqs-blue mb-4">{team.age} Squad</h3>
                  <div className="space-y-3 text-sm flex-grow mb-6">
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500">Head Coach</span>
                      <span className="font-semibold text-gqs-blue">{team.coach}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2 pt-1">
                      <span className="text-gray-500">Squad Size</span>
                      <span className="font-semibold text-gqs-blue">{team.playersCount} Players</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="text-gray-500">Training Days</span>
                      <span className="font-semibold text-gqs-blue">{team.trainingDays}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedTeam(team)}
                    className="w-full mt-auto bg-gray-50 hover:bg-gqs-blue hover:text-white text-gqs-blue font-medium py-3 rounded-sm transition-colors border border-gray-200 hover:border-gqs-blue text-sm uppercase tracking-wider"
                  >
                    View Roster & Stats
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

