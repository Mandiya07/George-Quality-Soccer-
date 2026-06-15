import { useState } from 'react';
import { Trophy, Calendar as CalendarIcon, MapPin, ListOrdered, Award, Activity, User, ChevronRight, FileText } from 'lucide-react';

export default function Fixtures() {
  const [activeTab, setActiveTab] = useState('Matches');

  const tabs = ['Matches', 'League Tables', 'Tournaments', 'Player Stats'];

  const matches = [
    { date: 'Oct 24, 2023', time: '14:00', home: 'George Quality Soccer U16', away: 'Swallows Academy U16', competition: 'Eswatini Youth League', venue: 'Waterford Kamhlaba', status: 'Upcoming' },
    { date: 'Oct 30, 2023', time: '10:00', home: 'Leopard Youth', away: 'George Quality Soccer U18', competition: 'Eswatini Youth League', venue: 'Somhlolo Stadium', status: 'Upcoming' },
    { date: 'Nov 05, 2023', time: '15:30', home: 'George Quality Soccer U14', away: 'Wanderers Juniors', competition: 'Friendly', venue: 'Waterford Kamhlaba', status: 'Upcoming' },
  ];

  const results = [
    { date: 'Oct 15, 2023', home: 'George Quality Soccer U18', homeScore: 3, awayScore: 1, away: 'Highlanders Youth', competition: 'Eswatini Youth League', result: 'W' },
    { date: 'Oct 12, 2023', home: 'Mbabane City Juniors', homeScore: 0, awayScore: 2, away: 'George Quality Soccer U16', competition: 'Eswatini Youth League', result: 'W' },
    { date: 'Oct 08, 2023', home: 'George Quality Soccer U14', homeScore: 1, awayScore: 1, away: 'Buffaloes Academy', competition: 'Eswatini Youth League', result: 'D' },
    { date: 'Oct 01, 2023', home: 'Eagles Development', homeScore: 2, awayScore: 1, away: 'George Quality Soccer U12', competition: 'Friendly', result: 'L' },
  ];

  const leagueTables = [
    {
      ageGroup: "U18 Eswatini Youth League",
      teams: [
        { rank: 1, name: "George Quality Soccer U18", pld: 14, w: 10, d: 3, l: 1, gf: 32, ga: 11, gd: 21, pts: 33 },
        { rank: 2, name: "Swallows Academy U18", pld: 14, w: 9, d: 4, l: 1, gf: 28, ga: 12, gd: 16, pts: 31 },
        { rank: 3, name: "Leopard Youth", pld: 14, w: 8, d: 3, l: 3, gf: 24, ga: 15, gd: 9, pts: 27 },
        { rank: 4, name: "Wanderers Juniors", pld: 14, w: 7, d: 2, l: 5, gf: 20, ga: 18, gd: 2, pts: 23 },
        { rank: 5, name: "Highlanders Youth", pld: 14, w: 5, d: 5, l: 4, gf: 15, ga: 14, gd: 1, pts: 20 },
      ]
    },
    {
      ageGroup: "U16 Eswatini Youth League",
      teams: [
        { rank: 1, name: "George Quality Soccer U16", pld: 12, w: 8, d: 2, l: 2, gf: 24, ga: 14, gd: 10, pts: 26 },
        { rank: 2, name: "Mbabane City Juniors", pld: 12, w: 7, d: 3, l: 2, gf: 22, ga: 12, gd: 10, pts: 24 },
        { rank: 3, name: "Green Mamba Youth", pld: 12, w: 6, d: 4, l: 2, gf: 18, ga: 10, gd: 8, pts: 22 },
      ]
    }
  ];

  const tournamentResults = [
    { name: "Manzini Invitational U16", year: "2023", result: "Champions", summary: "Won 2-1 in the final against Manzini Wanderers U16 after trailing at halftime." },
    { name: "National Spring Festival U14", year: "2023", result: "Runners-up", summary: "Lost on penalties in the final after a 0-0 draw." },
    { name: "Southern Africa Showcase U18", year: "2022", result: "Semi-finalists", summary: "Strong showing against top academies from South Africa." },
  ];

  const matchReports = [
    { date: "Oct 15, 2023", team: "U18", opponent: "Highlanders Youth", score: "3 - 1", author: "Coach George", excerpt: "A dominant second-half performance saw us overturn a 1-0 deficit. Thabo Mngomezulu scored a brace." },
    { date: "Oct 12, 2023", team: "U16", opponent: "Mbabane City Juniors", score: "2 - 0", author: "Coach Sipho", excerpt: "Solid defensive display. Our high press game worked perfectly leading to two counter-attack goals." },
  ];

  const playerStats = [
    { name: "Thabo Mngomezulu", team: "U18", position: "Forward", goals: 12, assists: 4, matches: 14 },
    { name: "Sipho Hlanze", team: "U16", position: "Forward", goals: 9, assists: 6, matches: 12 },
    { name: "Sibusiso Dlamini", team: "U18", position: "Midfielder", goals: 5, assists: 8, matches: 14 },
    { name: "Sanele Nxumalo", team: "U14", position: "Forward", goals: 7, assists: 2, matches: 10 },
    { name: "Muzi Ndlovu", team: "U16", position: "Midfielder", goals: 3, assists: 7, matches: 12 },
  ];

  return (
    <div className="w-full">
      <section className="bg-gqs-blue text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Fixtures, Results & Stats</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Keep track of all upcoming matches, recent performances, league standings, and player statistics.
          </p>
        </div>
      </section>

      <section className="py-10 bg-white border-b border-gray-100 sticky top-0 z-20 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
            {tabs.map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-md font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${
                  activeTab === tab 
                  ? 'bg-gqs-blue text-white shadow-md' 
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {tab === 'Matches' && <CalendarIcon size={18} />}
                {tab === 'League Tables' && <ListOrdered size={18} />}
                {tab === 'Tournaments' && <Trophy size={18} />}
                {tab === 'Player Stats' && <Activity size={18} />}
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 min-h-[500px]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {activeTab === 'Matches' && (
            <div className="space-y-16">
              {/* Upcoming Matches */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <CalendarIcon className="text-gqs-gold" size={28} />
                  <h2 className="text-3xl font-bold font-heading text-gqs-blue">Upcoming Matches</h2>
                </div>
                
                <div className="space-y-4">
                  {matches.map((match, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row items-center gap-6 group hover:border-gqs-gold/30 transition-colors">
                      <div className="md:w-48 text-center md:text-left md:border-r border-gray-100 md:pr-6 shrink-0">
                        <div className="font-bold text-gqs-blue text-lg">{match.date}</div>
                        <div className="text-sm text-gray-500 mt-1">{match.time}</div>
                      </div>
                      
                      <div className="flex-grow flex flex-col items-center justify-center w-full">
                        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">{match.competition}</div>
                        <div className="flex items-center justify-between w-full h5 font-bold font-heading text-lg">
                          <div className="flex-1 text-right">{match.home}</div>
                          <div className="px-6 text-gray-300 font-normal shrink-0">VS</div>
                          <div className="flex-1 text-left">{match.away}</div>
                        </div>
                      </div>

                      <div className="md:w-48 text-center md:text-right shrink-0">
                        <div className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-gqs-gold bg-yellow-50 px-3 py-1 rounded-full mb-2">
                          <MapPin size={14} /> {match.venue}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Match Reports & Recent Results */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <FileText className="text-gqs-gold" size={28} />
                  <h2 className="text-3xl font-bold font-heading text-gqs-blue">Recent Results & Reports</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {matchReports.map((report, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                      <div className="flex justify-between items-start mb-4">
                        <div className="text-xs font-bold text-gqs-gold uppercase tracking-wider">{report.team} MATCH REPORT</div>
                        <div className="text-xs text-gray-400">{report.date}</div>
                      </div>
                      <h3 className="font-bold text-lg text-gqs-blue mb-2">GQS {report.team} {report.score} {report.opponent}</h3>
                      <p className="text-gray-600 text-sm mb-4">"{report.excerpt}"</p>
                      <button className="text-xs font-bold uppercase tracking-wider text-gqs-blue hover:text-gqs-gold flex items-center gap-1">
                        Read Full Report <ChevronRight size={14} />
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-4">
                  {results.map((match, idx) => (
                    <div key={idx} className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row items-center gap-6 hover:shadow-md transition-shadow">
                      <div className="md:w-32 text-center md:text-left text-sm text-gray-500 font-medium shrink-0">
                        {match.date}
                      </div>
                      
                      <div className="flex-grow flex flex-col items-center justify-center w-full">
                        <div className="flex items-center justify-center w-full gap-4 sm:gap-8">
                          <div className={`flex-1 text-right font-bold text-lg ${match.home.includes('George Quality') ? 'text-gqs-blue' : 'text-gray-600'}`}>{match.home}</div>
                          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-md font-bold text-xl border border-gray-200 shrink-0">
                            <span className={match.home.includes('George Quality') && match.homeScore > match.awayScore ? 'text-gqs-gold' : ''}>{match.homeScore}</span>
                            <span className="text-gray-300">-</span>
                            <span className={match.away.includes('George Quality') && match.awayScore > match.homeScore ? 'text-gqs-gold' : ''}>{match.awayScore}</span>
                          </div>
                          <div className={`flex-1 text-left font-bold text-lg ${match.away.includes('George Quality') ? 'text-gqs-blue' : 'text-gray-600'}`}>{match.away}</div>
                        </div>
                        <div className="text-xs text-gray-400 uppercase tracking-widest mt-3">{match.competition}</div>
                      </div>

                      <div className="md:w-24 text-center md:text-right shrink-0">
                        <div className={`inline-flex items-center justify-center w-8 h-8 rounded font-bold text-sm
                          ${match.result === 'W' ? 'bg-green-100 text-green-700' : 
                            match.result === 'D' ? 'bg-gray-100 text-gray-700' : 
                            'bg-red-100 text-red-700'}`}>
                          {match.result}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'League Tables' && (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-blue-50 border border-blue-100 text-blue-800 p-4 rounded-lg flex items-start gap-4 mb-8">
                <ListOrdered className="shrink-0 mt-0.5" />
                <p className="text-sm font-medium">League tables are updated weekly. The top 2 teams from each division qualify for the national championships at the end of the regular season.</p>
              </div>

              {leagueTables.map((league, idx) => (
                <div key={idx}>
                  <h3 className="text-2xl font-bold font-heading text-gqs-blue mb-6">{league.ageGroup}</h3>
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-gray-50 text-gray-500 uppercase font-bold text-xs">
                        <tr>
                          <th className="px-6 py-4">Pos</th>
                          <th className="px-6 py-4">Club</th>
                          <th className="px-4 py-4 text-center">Played</th>
                          <th className="px-4 py-4 text-center">W</th>
                          <th className="px-4 py-4 text-center">D</th>
                          <th className="px-4 py-4 text-center">L</th>
                          <th className="px-4 py-4 text-center">GF</th>
                          <th className="px-4 py-4 text-center">GA</th>
                          <th className="px-4 py-4 text-center">GD</th>
                          <th className="px-6 py-4 text-center text-gqs-blue">Pts</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {league.teams.map((team, tIdx) => (
                          <tr key={tIdx} className={team.name.includes("George Quality") ? "bg-yellow-50/30" : ""}>
                            <td className="px-6 py-4 font-bold text-gray-800">{team.rank}</td>
                            <td className={`px-6 py-4 font-bold ${team.name.includes("George Quality") ? "text-gqs-blue" : "text-gray-700"}`}>{team.name}</td>
                            <td className="px-4 py-4 text-center">{team.pld}</td>
                            <td className="px-4 py-4 text-center">{team.w}</td>
                            <td className="px-4 py-4 text-center">{team.d}</td>
                            <td className="px-4 py-4 text-center">{team.l}</td>
                            <td className="px-4 py-4 text-center">{team.gf}</td>
                            <td className="px-4 py-4 text-center">{team.ga}</td>
                            <td className="px-4 py-4 text-center">{team.gd > 0 ? `+${team.gd}` : team.gd}</td>
                            <td className="px-6 py-4 text-center font-bold text-gqs-blue text-lg">{team.pts}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Tournaments' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {tournamentResults.map((tourney, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:border-gqs-gold/40 transition-colors">
                     <div className="flex justify-between items-start mb-4">
                       <Award size={28} className={tourney.result === 'Champions' ? 'text-yellow-400' : 'text-gray-400'} />
                       <span className="text-xs font-bold text-gray-400">{tourney.year}</span>
                     </div>
                     <h3 className="font-bold text-xl text-gqs-blue mb-1">{tourney.name}</h3>
                     <div className="inline-flex items-center gap-2 bg-gray-50 text-gqs-gold font-bold px-3 py-1 rounded text-sm mb-4">
                       {tourney.result}
                     </div>
                     <p className="text-gray-600 text-sm leading-relaxed">{tourney.summary}</p>
                   </div>
                 ))}
               </div>
            </div>
          )}

          {activeTab === 'Player Stats' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden overflow-x-auto">
                 <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold font-heading text-2xl text-gqs-blue">Top Performers</h3>
                    <div className="text-sm text-gray-500 font-medium">Across all competitions</div>
                 </div>
                 <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 uppercase font-bold text-xs">
                      <tr>
                        <th className="px-6 py-4">Player</th>
                        <th className="px-4 py-4">Squad</th>
                        <th className="px-4 py-4">Position</th>
                        <th className="px-4 py-4 text-center">Matches</th>
                        <th className="px-4 py-4 text-center text-gqs-blue">Goals</th>
                        <th className="px-4 py-4 text-center text-gqs-gold">Assists</th>
                        <th className="px-6 py-4 text-center">G/A per Match</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {playerStats.map((player, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4 font-bold text-gray-800 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600">
                              {player.name.charAt(0)}
                            </div>
                            {player.name}
                          </td>
                          <td className="px-4 py-4 font-semibold text-gray-600">{player.team}</td>
                          <td className="px-4 py-4 text-gray-500">{player.position}</td>
                          <td className="px-4 py-4 text-center font-medium">{player.matches}</td>
                          <td className="px-4 py-4 text-center font-bold text-gqs-blue text-lg">{player.goals}</td>
                          <td className="px-4 py-4 text-center font-bold text-gqs-gold text-lg">{player.assists}</td>
                          <td className="px-6 py-4 text-center font-bold text-gray-500">
                            {((player.goals + player.assists) / player.matches).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
               </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}

