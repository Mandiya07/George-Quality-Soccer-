import { Play, Image as ImageIcon, X, Share2, Facebook, Twitter, Link as LinkIcon, Download } from 'lucide-react';
import { useState } from 'react';

type MediaType = 'image' | 'video';
type MediaItem = {
  id: string;
  url: string;
  title: string;
  category: string;
  type: MediaType;
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All Media");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    "All Media",
    "Training Sessions",
    "Matches",
    "Tournaments",
    "Community Outreach",
    "Awards & Achievements"
  ];

  const media: MediaItem[] = [
    { id: '1', url: 'https://images.unsplash.com/photo-1518605368461-1ee7e530263e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'U14 Training Drill', category: 'Training Sessions', type: 'image' },
    { id: '2', url: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Match Action - U16 vs Leopards', category: 'Matches', type: 'image' },
    { id: '3', url: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Coach Instructions', category: 'Training Sessions', type: 'image' },
    { id: '4', url: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Goal Celebration - Cup Final', category: 'Matches', type: 'video' },
    { id: '5', url: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Tournament Winners (U16)', category: 'Tournaments', type: 'image' },
    { id: '6', url: 'https://images.unsplash.com/photo-1431324155629-1a6fb1ce8f4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Pre-match Huddle', category: 'Matches', type: 'image' },
    { id: '7', url: 'https://images.unsplash.com/photo-1574629810360-7efbb1925846?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Community Park Cleanup', category: 'Community Outreach', type: 'image' },
    { id: '8', url: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Player of the Year Award', category: 'Awards & Achievements', type: 'image' },
    { id: '9', url: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Eswatini Youth Cup Finals', category: 'Tournaments', type: 'video' }
  ];

  const filteredMedia = activeCategory === "All Media" 
    ? media 
    : media.filter(m => m.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  };

  const copyToClipboard = () => {
    alert("Link copied to clipboard!");
  };

  return (
    <div className="w-full">
      <section className="bg-gradient-to-r from-gqs-blue to-gray-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Academy Gallery</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Experience the passion, dedication, and joy of football at George Quality Soccer through our visual journey.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex gap-3 mb-10 overflow-x-auto pb-4 hide-scrollbar">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-sm font-medium whitespace-nowrap transition-colors border ${
                  activeCategory === cat 
                  ? 'bg-gqs-blue text-white border-gqs-blue' 
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredMedia.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMedia.map((item, idx) => (
                <div 
                  key={item.id} 
                  onClick={() => openLightbox(idx)}
                  className="relative aspect-[4/3] rounded-lg overflow-hidden group cursor-pointer shadow-sm border border-gray-100 bg-gray-200"
                >
                  <img src={item.url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  {item.type === 'video' && (
                    <div className="absolute top-4 right-4 bg-black/60 p-2 rounded-full backdrop-blur-sm z-10">
                      <Play size={16} className="text-white fill-white" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-gqs-blue/90 via-gqs-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-xs font-bold text-gqs-gold uppercase tracking-wider mb-2 block">{item.category}</span>
                      <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                      <div className="flex items-center gap-4 text-white/80">
                        <span className="flex items-center gap-1.5 text-sm hover:text-white transition-colors" onClick={(e) => { e.stopPropagation(); copyToClipboard(); }}>
                          <Share2 size={16} /> Share
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <ImageIcon size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-600 mb-2">No media found</h3>
              <p className="text-gray-500">Check back later for updates in this category.</p>
            </div>
          )}

        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center backdrop-blur-sm" onClick={closeLightbox}>
          <div className="absolute top-0 w-full p-4 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
            <div className="text-white">
              <span className="font-bold text-gqs-gold mr-3">{filteredMedia[lightboxIndex].category}</span>
              <span className="hidden sm:inline opacity-80">{filteredMedia[lightboxIndex].title}</span>
            </div>
            <div className="flex items-center gap-4 text-white">
              <button className="hover:text-gqs-gold transition-colors p-2" onClick={(e) => { e.stopPropagation(); copyToClipboard(); }} title="Copy Link">
                <LinkIcon size={20} />
              </button>
              <button className="hover:text-gqs-gold transition-colors p-2" title="Download">
                <Download size={20} />
              </button>
              <button className="hover:text-red-500 transition-colors bg-white/10 rounded-full p-2" onClick={closeLightbox}>
                <X size={24} />
              </button>
            </div>
          </div>
          
          <div className="max-w-6xl w-full max-h-[80vh] px-4 flex items-center justify-center relative" onClick={(e) => e.stopPropagation()}>
            {filteredMedia[lightboxIndex].type === 'video' ? (
              <div className="relative w-full aspect-video bg-gray-900 border border-gray-800 rounded-lg overflow-hidden flex items-center justify-center">
                <img src={filteredMedia[lightboxIndex].url} alt={filteredMedia[lightboxIndex].title} className="absolute inset-0 w-full h-full object-cover opacity-50" />
                <button className="relative z-10 w-20 h-20 bg-gqs-blue text-white rounded-full flex items-center justify-center hover:bg-gqs-gold hover:text-black transition-colors shadow-xl">
                  <Play size={32} className="fill-current ml-2" />
                </button>
              </div>
            ) : (
              <img 
                src={filteredMedia[lightboxIndex].url} 
                alt={filteredMedia[lightboxIndex].title} 
                className="max-w-full max-h-[80vh] object-contain rounded shadow-2xl" 
              />
            )}
            
            {/* Prev/Next Controls */}
            {lightboxIndex > 0 && (
              <button 
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-gqs-gold hover:text-black transition-colors"
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex - 1); }}
              >
                &larr;
              </button>
            )}
            {lightboxIndex < filteredMedia.length - 1 && (
              <button 
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-gqs-gold hover:text-black transition-colors"
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex + 1); }}
              >
                &rarr;
              </button>
            )}
          </div>
          
          <div className="absolute bottom-0 w-full p-6 text-center text-white bg-gradient-to-t from-black/80 to-transparent sm:hidden">
            <h3 className="font-bold">{filteredMedia[lightboxIndex].title}</h3>
          </div>
        </div>
      )}
    </div>
  );
}
