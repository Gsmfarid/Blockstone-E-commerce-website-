
import React from 'react';
import { Mail, Phone, MapPin, ChevronRight, HelpCircle, ShieldCheck, RefreshCcw, FileText } from 'lucide-react';

interface InfoPageProps {
  type: string;
  onNavigate: (section: string) => void;
}

const InfoPage: React.FC<InfoPageProps> = ({ type, onNavigate }) => {
  const contentMap: any = {
    about: {
      title: 'Our Atelier',
      subtitle: 'The Legacy of Black Stone',
      body: 'Founded in 2024, Black Stone Fashion was born from a desire to merge traditional craftsmanship with contemporary aesthetic minimalism. We believe that true luxury is found in the details—the whisper of silk, the weight of fine cashmere, and the precision of a master tailor’s stitch. Our Dhaka-based atelier serves as the heart of our operations, where every piece is curated with obsessive attention to quality.',
      image: 'https://images.unsplash.com/photo-1441984969175-8c76ac835a73?auto=format&fit=crop&q=80&w=1200'
    },
    contact: {
      title: 'Concierge',
      subtitle: 'Reach our Style Advisors',
      body: 'Whether you have a question about a specific piece or need assistance with your order, our luxury concierge is here to assist you.',
      items: [
        { icon: MapPin, label: 'Atelier Location', val: 'House 42, Road 7, Gulshan 2, Dhaka 1212' },
        { icon: Phone, label: 'Direct Line', val: '+880 1234 567890' },
        { icon: Mail, label: 'Digital Inquiries', val: 'concierge@blackstone.com' }
      ]
    },
    faq: {
      title: 'Assistance',
      subtitle: 'Frequently Asked Questions',
      questions: [
        { q: 'How do I determine my correct size?', a: 'Please refer to our comprehensive Size Guide link on every product page. If you are between sizes, we recommend sizing up for tailored pieces.' },
        { q: 'What is the estimated delivery timeframe?', a: 'Dhaka orders are typically delivered within 24-48 hours. Regional deliveries take 3-5 business days.' },
        { q: 'Can I visit the atelier for a fitting?', a: 'Yes, we welcome guests by appointment at our Gulshan 2 showroom for personalized styling sessions.' }
      ]
    },
    privacy: {
      title: 'Privacy',
      subtitle: 'Data Integrity & Ethics',
      body: 'Your privacy is paramount. Black Stone Fashion employs end-to-end encryption for all transactions. We do not share your aesthetic preferences or personal data with third-party entities. Our data practices are fully compliant with international digital ethics standards.'
    }
  };

  const current = contentMap[type] || contentMap.about;

  return (
    <div className="max-w-4xl mx-auto px-4 py-48 animate-in slide-in-from-bottom-8 duration-1000">
      <div className="text-center mb-24">
        <h1 className="text-6xl font-bold serif mb-6">{current.title}</h1>
        <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.5em]">{current.subtitle}</p>
      </div>

      {current.image && (
        <div className="aspect-[21/9] rounded-[3rem] overflow-hidden mb-24 shadow-2xl">
          <img src={current.image} className="w-full h-full object-cover grayscale" />
        </div>
      )}

      <div className="prose dark:prose-invert max-w-none">
        <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-light italic mb-16 border-l-4 border-zinc-900 pl-12">
          {current.body}
        </p>

        {current.items && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {current.items.map((item: any, i: number) => (
              <div key={i} className="bg-white dark:bg-zinc-900 p-8 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 shadow-sm text-center">
                <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon size={20} className="text-zinc-400" />
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">{item.label}</h4>
                <p className="text-sm font-bold">{item.val}</p>
              </div>
            ))}
          </div>
        )}

        {current.questions && (
          <div className="space-y-6 mb-24">
            {current.questions.map((q: any, i: number) => (
              <div key={i} className="p-10 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm group cursor-pointer hover:border-zinc-900 transition-all">
                <h4 className="text-xl font-bold serif mb-4 flex items-center justify-between">
                  {q.q} <ChevronRight size={18} className="text-zinc-200 group-hover:text-zinc-900 transition-all" />
                </h4>
                <p className="text-zinc-500 font-light leading-relaxed">{q.a}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pt-16 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap justify-center gap-12">
        {['About', 'Contact', 'FAQ', 'Privacy', 'Terms'].map(link => (
          <button 
            key={link} 
            onClick={() => onNavigate(link.toLowerCase())}
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-zinc-900 transition-colors"
          >
            {link}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InfoPage;
