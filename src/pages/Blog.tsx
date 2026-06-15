import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "The Importance of Rest and Recovery in Youth Football",
      excerpt: "Why sleep and proper recovery protocols are just as important as the hours spent training on the pitch.",
      category: "Fitness & Health",
      author: "George",
      date: "Oct 18, 2023",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Pre-Match Meal Ideas for Peak Performance",
      excerpt: "What academy players should be eating 24 hours before a competitive match to ensure maximum energy levels.",
      category: "Nutrition",
      author: "David Nkhata",
      date: "Oct 10, 2023",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Developing Game Intelligence (Football IQ)",
      excerpt: "Technical ability is only half the battle. How we teach players to read the game and anticipate the next phase of play.",
      category: "Training Tips",
      author: "Sipho Dlamini",
      date: "Oct 02, 2023",
      image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Balancing Academics and Elite Football Training",
      excerpt: "Practical tips for our student-athletes on managing their time effectively between the classroom and the pitch.",
      category: "Youth Development",
      author: "George",
      date: "Sep 25, 2023",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-gqs-blue text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Academy Blog</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Insights, training tips, nutrition advice, and news from the coaching staff at George Quality Soccer.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Featured Post */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold font-heading text-gqs-blue mb-6">Featured Article</h2>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row group">
              <div className="md:w-1/2 aspect-video md:aspect-auto overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Featured Post" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-yellow-50 text-gqs-gold font-bold uppercase tracking-wider text-xs px-3 py-1 rounded w-max mb-4">
                  Academy News
                </div>
                <h3 className="text-3xl font-bold font-heading text-gqs-blue mb-4 group-hover:text-gqs-gold transition-colors">
                  GQS Announces New European Partnership for U18 Talent Pathway
                </h3>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  We are thrilled to announce a groundbreaking partnership with a prominent European academy network, creating direct trials opportunities for our most promising U18 players starting next season.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 border-b border-gray-100 pb-6">
                  <span className="flex items-center gap-1.5"><User size={16} /> George</span>
                  <span className="flex items-center gap-1.5"><Calendar size={16} /> Oct 22, 2023</span>
                </div>
                <Link to="#" className="font-bold text-gqs-blue hover:text-gqs-gold transition-colors inline-flex items-center gap-2">
                  Read Full Article <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group">
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4 bg-white text-gqs-blue font-bold uppercase tracking-wider text-[10px] px-2 py-1 rounded shadow-sm">
                    {post.category}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold font-heading text-gqs-blue mb-3 group-hover:text-gqs-gold transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-6 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                    <div className="flex flex-col gap-1 text-xs text-gray-500">
                      <span className="font-semibold text-gray-800">{post.author}</span>
                      <span>{post.date}</span>
                    </div>
                    <Link to="#" className="text-sm font-bold text-gqs-blue hover:text-gqs-gold transition-colors px-4 py-2 border border-gray-200 rounded hover:border-gqs-gold bg-gray-50 hover:bg-white">
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
