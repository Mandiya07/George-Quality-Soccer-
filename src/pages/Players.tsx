import { Play, TrendingUp, ChevronLeft, Activity, Video, GraduationCap, X, FileText } from 'lucide-react';
import { useState } from 'react';

type PlayerData = {
  id: number;
  name: string;
  position: string;
  age: number;
  squad: string;
  image: string;
  number: number;
  height: string;
  weight: string;
  preferredFoot: string;
  strengths: string[];
  stats: { apps: number; goals: number; assists: number; passAcc?: string; cleanSheets?: number };
  academics: { school: string; grade: string; gpa: string };
  highlights: string[];
};

export default function Players() {
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerData | null>(null);

  const players: PlayerData[] = [
    { 
      id: 1, name: 'Sibusiso Dlamini', position: 'Attacking Midfielder', age: 17, squad: 'U18', number: 10,
      image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      height: '1.75m', weight: '68kg', preferredFoot: 'Right',
      strengths: ['Vision', 'Passing Accuracy', 'Close Control', 'Set Pieces'],
      stats: { apps: 14, goals: 5, assists: 8, passAcc: '88%' },
      academics: { school: 'Waterford Kamhlaba', grade: 'Grade 11', gpa: '3.6' },
      highlights: ['https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
    },
    { 
      id: 2, name: 'Thabo Mngomezulu', position: 'Striker', age: 16, squad: 'U18', number: 9,
      image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      height: '1.82m', weight: '74kg', preferredFoot: 'Left',
      strengths: ['Finishing', 'Pace', 'Aerial Ability', 'Off-the-ball Movement'],
      stats: { apps: 14, goals: 12, assists: 4, passAcc: '76%' },
      academics: { school: 'Mbabane Central', grade: 'Form 4', gpa: '3.2' },
      highlights: ['https://images.unsplash.com/photo-1511886929837-354d827aae26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
    },
    { 
      id: 3, name: 'Muzi Ndlovu', position: 'Center Back', age: 15, squad: 'U16', number: 5,
      image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      height: '1.85m', weight: '76kg', preferredFoot: 'Right',
      strengths: ['Tackling', 'Positioning', 'Leadership', 'Strength'],
      stats: { apps: 12, goals: 2, assists: 1, passAcc: '84%' },
      academics: { school: 'St. Marks High School', grade: 'Form 3', gpa: '3.4' },
      highlights: ['https://images.unsplash.com/photo-1431324155629-1a6fb1ce8f4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
    },
    { 
      id: 4, name: 'Bheki Zwane', position: 'Goalkeeper', age: 17, squad: 'U18', number: 1,
      image: 'https://images.unsplash.com/photo-1518605368461-1ee7e530263e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      height: '1.88m', weight: '80kg', preferredFoot: 'Right',
      strengths: ['Shot Stopping', 'Reflexes', 'Distribution', 'Command of Area'],
      stats: { apps: 14, goals: 0, assists: 1, cleanSheets: 6 },
      academics: { school: 'Waterford Kamhlaba', grade: 'Grade 11', gpa: '3.8' },
      highlights: ['https://images.unsplash.com/photo-1560272564-c83b66b1ad12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
    },
  ];

  if (selectedPlayer) {
    return (
      <div className="w-full bg-gray-50 min-h-screen pb-20">
        <div className="bg-gqs-blue text-white py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <button 
              onClick={() => setSelectedPlayer(null)}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-8 text-sm font-medium"
            >
              <ChevronLeft size={16} /> Back to Players
            </button>
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-48 h-64 md:w-64 md:h-80 rounded-xl overflow-hidden shadow-2xl shrink-0 bg-gray-800">
                <img src={selectedPlayer.image} alt={selectedPlayer.name} className="w-full h-full object-cover Mix-blend-overlay opacity-90" />
              </div>
              <div className="flex flex-col justify-end pb-4 border-b border-white/20 flex-grow">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-4xl font-heading font-bold text-gqs-gold">#{selectedPlayer.number}</span>
                  <div className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {selectedPlayer.squad} Squad
                  </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold font-heading mb-2">{selectedPlayer.name}</h1>
                <p className="text-xl text-gray-300 mb-6">{selectedPlayer.position}</p>
                <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-gray-300 font-medium">
                  <div className="flex flex-col"><span className="text-gray-500 uppercase text-xs mb-1">Age</span><span className="text-white text-base">{selectedPlayer.age}</span></div>
                  <div className="flex flex-col"><span className="text-gray-500 uppercase text-xs mb-1">Height</span><span className="text-white text-base">{selectedPlayer.height}</span></div>
                  <div className="flex flex-col"><span className="text-gray-500 uppercase text-xs mb-1">Weight</span><span className="text-white text-base">{selectedPlayer.weight}</span></div>
                  <div className="flex flex-col"><span className="text-gray-500 uppercase text-xs mb-1">Foot</span><span className="text-white text-base">{selectedPlayer.preferredFoot}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-8 lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h3 className="text-2xl font-bold font-heading text-gqs-blue mb-6 border-b border-gray-100 pb-4 flex items-center gap-2">
                  <Activity className="text-gqs-gold" /> Key Strengths
                </h3>
                <div className="flex flex-wrap gap-3">
                  {selectedPlayer.strengths.map((str, i) => (
                    <span key={i} className="bg-blue-50 text-gqs-blue border border-blue-100 px-4 py-2 rounded-full text-sm font-bold">
                      {str}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h3 className="text-2xl font-bold font-heading text-gqs-blue mb-6 border-b border-gray-100 pb-4 flex items-center gap-2">
                  <Video className="text-gqs-gold" /> Video Highlights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedPlayer.highlights.map((vid, i) => (
                    <div key={i} className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden group cursor-pointer border border-gray-200">
                      <img src={vid} alt={`Highlight ${i+1}`} className="absolute w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-gqs-blue/90 text-white rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-gqs-gold group-hover:text-gqs-black transition-all">
                          <Play size={24} className="fill-current ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 bg-black/60 px-2 py-1 rounded text-white text-xs font-bold">Session 2023</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 border-t-4 border-t-gqs-blue">
                <h3 className="text-xl font-bold font-heading text-gqs-blue mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                  <FileText className="text-gqs-gold" size={20} /> Season Statistics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-gqs-blue">{selectedPlayer.stats.apps}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Appearances</span>
                  </div>
                  <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-gqs-blue">{selectedPlayer.stats.goals}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Goals</span>
                  </div>
                  {selectedPlayer.stats.passAcc && (
                    <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-center">
                      <span className="block text-2xl font-bold text-gqs-blue">{selectedPlayer.stats.passAcc}</span>
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Pass Acc</span>
                    </div>
                  )}
                  {selectedPlayer.stats.cleanSheets !== undefined && (
                    <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-center">
                      <span className="block text-2xl font-bold text-gqs-blue">{selectedPlayer.stats.cleanSheets}</span>
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Clean Sheets</span>
                    </div>
                  )}
                  <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-gqs-blue">{selectedPlayer.stats.assists}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Assists</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 border-t-4 border-t-gqs-gold">
                <h3 className="text-xl font-bold font-heading text-gqs-blue mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                  <GraduationCap className="text-gqs-gold" size={20} /> Academics & Info
                </h3>
                 <div className="space-y-4">
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500 text-sm">School</span>
                    <span className="font-semibold text-gqs-blue text-sm">{selectedPlayer.academics.school}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500 text-sm">Grade</span>
                    <span className="font-semibold text-gqs-blue text-sm">{selectedPlayer.academics.grade}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">GPA</span>
                    <span className="font-bold text-gqs-gold text-sm">{selectedPlayer.academics.gpa}</span>
                  </div>
                </div>
                <button className="w-full mt-6 py-2 bg-gqs-blue text-white hover:bg-black transition-colors rounded text-sm font-bold flex items-center justify-center gap-2">
                  <TrendingUp size={16} /> Contact Academy / Scout Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <section className="bg-gqs-blue text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Player Showcase</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
            Discover the elite talent developing within the George Quality Soccer academy. Profiles for scouts, recruiters, and fans.
          </p>
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
            <TrendingUp size={18} className="text-gqs-gold" />
            <span className="text-sm font-medium">Scout viewing mode active</span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
            <div className="flex bg-white rounded-md shadow-sm border border-gray-200 p-1 w-full sm:w-auto">
              <button className="px-6 py-2 rounded text-sm font-medium bg-gqs-blue text-white w-full sm:w-auto">U18 Squad</button>
              <button className="px-6 py-2 rounded text-sm font-medium text-gray-600 hover:bg-gray-50 w-full sm:w-auto">U16 Squad</button>
              <button className="px-6 py-2 rounded text-sm font-medium text-gray-600 hover:bg-gray-50 w-full sm:w-auto">U14 Squad</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {players.map((player) => (
              <div key={player.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 group flex flex-col h-full">
                <div className="aspect-[4/5] relative overflow-hidden bg-gray-100 shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-gqs-blue/90 via-gqs-blue/30 to-transparent opacity-80 z-10"></div>
                  <img 
                    src={player.image} 
                    alt={player.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                    <div className="flex justify-between items-end mb-1">
                      <h3 className="text-xl font-bold font-heading text-white line-clamp-1">{player.name}</h3>
                      <span className="text-gqs-gold font-bold font-heading text-lg leading-none">#{player.number}</span>
                    </div>
                    <p className="text-gray-300 text-xs font-medium">{player.position}</p>
                  </div>
                </div>
                
                <div className="p-4 flex flex-col flex-grow">
                  <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-4 mb-4">
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Age</div>
                      <div className="font-bold text-gray-800 text-sm">{player.age}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Height</div>
                      <div className="font-bold text-gray-800 text-sm">{player.height}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedPlayer(player)}
                    className="w-full mt-auto py-2.5 bg-gray-50 text-gqs-blue border border-gray-200 text-sm font-bold rounded flex items-center justify-center gap-2 hover:bg-gqs-blue hover:text-white transition-colors uppercase tracking-wider"
                  >
                     View Profile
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

