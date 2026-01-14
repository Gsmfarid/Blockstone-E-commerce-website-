
import React from 'react';
import { ArrowRight, Calendar, User, Clock, ChevronRight } from 'lucide-react';

interface BlogPageProps {
  onNavigate: (section: string) => void;
}

const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
  const posts = [
    {
      id: '1',
      title: 'The Art of Quiet Luxury: Minimalism in 2024',
      excerpt: 'Discover why the worlds most discerning dressers are moving towards understated excellence and neutral palettes.',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1200',
      category: 'Lifestyle',
      date: 'March 24, 2024',
      readTime: '6 min read'
    },
    {
      id: '2',
      title: 'Silk & Stone: Crafting the Ethereal Collection',
      excerpt: 'A behind-the-scenes look at our latest silk series, from hand-stitched details to sustainable sourcing.',
      image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1200',
      category: 'Atelier',
      date: 'March 18, 2024',
      readTime: '4 min read'
    },
    {
      id: '3',
      title: 'Mastering the Winter Layering Technique',
      excerpt: 'How to combine cashmere and wool overcoats without sacrificing silhouette or sophistication.',
      image: 'https://images.unsplash.com/photo-1539533113208-f6df8145741f?auto=format&fit=crop&q=80&w=1200',
      category: 'Style Guide',
      date: 'March 12, 2024',
      readTime: '8 min read'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 animate-in fade-in duration-1000">
      <div className="text-center mb-24">
        <h1 className="text-6xl md:text-8xl font-bold serif mb-6 uppercase tracking-tighter">The Journal</h1>
        <p className="text-zinc-400 text-lg uppercase tracking-[0.4em]">Chronicles of Aesthetic & Excellence</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Featured Post */}
        <div className="lg:col-span-12 group cursor-pointer" onClick={() => {}}>
          <div className="relative aspect-[21/9] rounded-[4rem] overflow-hidden mb-12">
            <img src={posts[0].image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt={posts[0].title} />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
            <div className="absolute bottom-12 left-12 right-12 text-white">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">{posts[0].category}</span>
              <h2 className="text-4xl md:text-6xl font-bold serif mb-6">{posts[0].title}</h2>
              <p className="text-zinc-300 max-w-xl text-lg font-light leading-relaxed mb-8">{posts[0].excerpt}</p>
              <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <span className="flex items-center gap-2"><Calendar size={14} /> {posts[0].date}</span>
                <span className="flex items-center gap-2"><Clock size={14} /> {posts[0].readTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Post Grid */}
        {posts.slice(1).map(post => (
          <div key={post.id} className="lg:col-span-6 group cursor-pointer">
            <div className="aspect-[16/10] rounded-[3rem] overflow-hidden mb-8 bg-zinc-100">
              <img src={post.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" alt={post.title} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-4 block">{post.category}</span>
            <h3 className="text-3xl font-bold serif mb-4 group-hover:tracking-wider transition-all duration-500">{post.title}</h3>
            <p className="text-zinc-500 font-light leading-relaxed mb-8 line-clamp-2">{post.excerpt}</p>
            <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-900 dark:text-white border-b border-zinc-900 pb-1">
              Read Piece <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-32 pt-16 border-t border-zinc-100 dark:border-zinc-800 text-center">
         <button className="px-16 py-6 border-2 border-zinc-900 text-zinc-900 dark:text-white dark:border-white rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-zinc-900 hover:text-white transition-all">
           View Full Archive
         </button>
      </div>
    </div>
  );
};

export default BlogPage;
