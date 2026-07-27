import React, { useState } from 'react';
import { ArrowRight, Clock, BookOpen, X, Calendar, Sparkles } from 'lucide-react';

import imgSteuergestaltung from '../assets/img/kernkompetenzen/steuergestaltung.webp';
import imgUnternehmerEntwicklung from '../assets/img/kernkompetenzen/unternehmer_entwicklung.webp';
import imgVersorgungswerk from '../assets/img/kernkompetenzen/versorgungswerk.webp';

export interface BlogPost {
  id: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  subtext: string;
  imageUrl: string;
  contentParagraphs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'steuern-in-vermoegen-wandeln',
    category: 'Steuergestaltung & Vermögen',
    readTime: '4 Min. Lesezeit',
    date: '24. Juli 2026',
    title: 'Steuern in Vermögen wandeln – so holen Sie mehr aus Ihrem Unternehmen',
    subtext: 'Viele Unternehmer zahlen Jahr für Jahr zu viel Steuern, ohne es zu merken. Mit der richtigen Gestaltung wird aus der Steuerlast echter Vermögensaufbau. Wir zeigen Ihnen, wie Sie legal und nachhaltig Steuern in Kapital verwandeln – und warum „Wer Steuern zahlt, hat auch das Recht, Steuern zu sparen“ mehr als nur ein Spruch ist.',
    imageUrl: imgSteuergestaltung,
    contentParagraphs: [
      'Viele Unternehmer zahlen Jahr für Jahr zu viel Steuern, ohne es zu merken. Mit der richtigen Gestaltung wird aus der Steuerlast echter Vermögensaufbau. Wir zeigen Ihnen, wie Sie legal und nachhaltig Steuern in Kapital verwandeln – und warum „Wer Steuern zahlt, hat auch das Recht, Steuern zu sparen“ mehr als nur ein Spruch ist.',
      'Durch vorausschauende Holdingstrukturen, steueroptimierte Reinvestitionen und maßgeschneiderte Gestaltungskonzepte bleibt wesentlich mehr Substanz im Unternehmen und in Ihrer privaten Vermögenssphäre. Statt rein retrospektiver Steuerdeklaration geht es um strategische Vermögensentwicklung.',
      'Sprechen Sie mit unseren Experten, um Ihre individuelle Steuersituation analysieren und ungenutztes Potenzial rechtssicher ausschöpfen zu lassen.'
    ]
  },
  {
    id: 'unternehmerentwicklung-bester-chef',
    category: 'Unternehmerentwicklung',
    readTime: '5 Min. Lesezeit',
    date: '18. Juli 2026',
    title: 'Unternehmerentwicklung: Warum der beste Chef der ist, der an sich selbst arbeitet',
    subtext: 'Ihr Unternehmen wächst nur so weit, wie Sie selbst wachsen. Viele Mittelständler stecken in operativen Themen fest und vernachlässigen die eigene Weiterentwicklung. Erfahren Sie, wie strukturierte Unternehmerentwicklung Ihnen hilft, klarer zu führen, bessere Entscheidungen zu treffen und wieder mehr Freiheit in Ihrem Alltag zu gewinnen.',
    imageUrl: imgUnternehmerEntwicklung,
    contentParagraphs: [
      'Ihr Unternehmen wächst nur so weit, wie Sie selbst wachsen. Viele Mittelständler stecken in operativen Themen fest und vernachlässigen die eigene Weiterentwicklung. Erfahren Sie, wie strukturierte Unternehmerentwicklung Ihnen hilft, klarer zu führen, bessere Entscheidungen zu treffen und wieder mehr Freiheit in Ihrem Alltag zu gewinnen.',
      'Echte Unternehmerfreiheit entsteht erst dann, wenn das Geschäft auch ohne Ihre ständige operative Anwesenheit reibungslos funktioniert. Durch gezieltes Sparring, strategisches Rollenverständnis und klare Führungssysteme verlassen Sie das Hamsterrad des Tagesgeschäfts.',
      'Wir begleiten Inhaber und Führungskräfte dabei, vom Reagieren ins Agieren zu kommen und das Unternehmen zukunftssicher und skalierbar aufzustellen.'
    ]
  },
  {
    id: 'mitarbeiter-binden-versorgungswerk',
    category: 'Mitarbeiter & Vorsorge',
    readTime: '4 Min. Lesezeit',
    date: '10. Juli 2026',
    title: 'Mitarbeiter binden und Altersarmut verhindern – so wird Ihr Versorgungswerk zum echten Vorteil',
    subtext: 'Gute Leute zu finden ist schwer – sie zu halten noch schwerer. Ein durchdachtes betriebliches Versorgungswerk ist eines der stärksten Instrumente, um Mitarbeiter langfristig zu binden und gleichzeitig soziale Verantwortung zu übernehmen. Wir erklären, wie Sie Vorsorge so gestalten, dass sie für Sie und Ihr Team wirklich wirkt.',
    imageUrl: imgVersorgungswerk,
    contentParagraphs: [
      'Gute Leute zu finden ist schwer – sie zu halten noch schwerer. Ein durchdachtes betriebliches Versorgungswerk ist eines der stärksten Instrumente, um Mitarbeiter langfristig zu binden und gleichzeitig soziale Verantwortung zu übernehmen. Wir erklären, wie Sie Vorsorge so gestalten, dass sie für Sie und Ihr Team wirklich wirkt.',
      'In Zeiten des Fachkräftemangels reines Gehalt oft nicht mehr aus. Ein rechtssicheres, betriebliches Versorgungswerk wertet Ihr Arbeitgeberimage massiv auf, schafft messbare finanzielle Vorteile für Ihre Belegschaft und schützt vor Haftungsrisiken.',
      'Lassen Sie uns gemeinsam ein Versorgungswerk aufbauen, das genau zu Ihrer Unternehmenskultur und Ihren finanziellen Rahmenbedingungen passt.'
    ]
  }
];

interface BlogSectionProps {
  onOpenConsultation: (locationName?: string) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onOpenConsultation }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 bg-[#F8F6F2] text-[#2E2E2E] border-t border-[#E8E2D8] relative">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#111111] text-[#B89B5E] text-xs font-semibold tracking-widest uppercase mb-4 shadow-sm border border-[#B89B5E]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Aktuelles & Einblicke</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury font-bold text-[#111111] tracking-tight">
            Impulse & Wissen für Ihren Erfolg
          </h2>
          <div className="w-20 h-0.5 bg-[#B89B5E] mx-auto mt-6 mb-6" />
          <p className="text-base sm:text-lg text-[#555555] font-light leading-relaxed">
            Aktuelle Fachbeiträge, strategische Ansätze und praxiserprobte Handlungsempfehlungen unserer Experten.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-white border border-[#E2DCCE] hover:border-[#B89B5E] rounded-none overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 flex flex-col justify-between cursor-pointer transform hover:-translate-y-1"
            >
              <div>
                {/* Header Image */}
                <div className="relative h-60 overflow-hidden bg-[#111111]">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-[#111111]/90 backdrop-blur-md text-[#B89B5E] text-[11px] font-semibold tracking-wider uppercase px-3 py-1 border-l-2 border-[#B89B5E]">
                    {post.category}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8">
                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-xs text-[#888888] mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#B89B5E]" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B89B5E]" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#111111] group-hover:text-[#B89B5E] transition-colors duration-300 leading-snug mb-4">
                    {post.title}
                  </h3>

                  {/* Subtext */}
                  <p className="text-sm text-[#555555] leading-relaxed font-light line-clamp-4">
                    {post.subtext}
                  </p>
                </div>
              </div>

              {/* Card Footer / Weiterlesen Link */}
              <div className="p-6 sm:p-8 pt-0 mt-auto border-t border-[#F0EBE1] flex items-center justify-between text-[#111111] group-hover:text-[#B89B5E] font-semibold text-sm transition-colors duration-300">
                <span className="inline-flex items-center gap-2">
                  <span>Weiterlesen</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
                </span>
                <BookOpen className="w-4 h-4 text-[#B89B5E] opacity-70 group-hover:opacity-100" />
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Detail Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#111111] text-white border border-[#B89B5E]/40 shadow-2xl overflow-y-auto my-8">
            
            {/* Modal Image Header */}
            <div className="relative h-72 sm:h-96 overflow-hidden">
              <img
                src={selectedPost.imageUrl}
                alt={selectedPost.title}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2.5 bg-[#111111]/80 text-white hover:text-[#B89B5E] rounded-full border border-white/20 hover:border-[#B89B5E] transition-colors cursor-pointer"
                aria-label="Schließen"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs text-[#B89B5E] tracking-widest uppercase font-semibold block mb-2">
                  {selectedPost.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#F8F6F2] leading-snug">
                  {selectedPost.title}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-10 space-y-6 text-[#DDD7CC]">
              <div className="flex items-center gap-4 text-xs text-[#B89B5E] border-b border-[#B89B5E]/20 pb-4">
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>

              {selectedPost.contentParagraphs.map((para, idx) => (
                <p key={idx} className="text-base leading-relaxed font-light text-gray-200">
                  {para}
                </p>
              ))}

              {/* Consultation CTA Inside Modal */}
              <div className="pt-6 mt-8 border-t border-[#B89B5E]/30 bg-[#1A1A1A] p-6 text-center">
                <h4 className="text-lg font-serif-luxury text-white font-semibold mb-2">
                  Möchten Sie dieses Thema für Ihr Unternehmen vertiefen?
                </h4>
                <p className="text-xs text-gray-400 mb-5">
                  Vereinbaren Sie jetzt ein unverbindliches Strategiegespräch mit unseren Experten.
                </p>
                <button
                  onClick={() => {
                    setSelectedPost(null);
                    onOpenConsultation();
                  }}
                  className="px-6 py-3 bg-[#B89B5E] hover:bg-[#D4B36A] text-[#111111] font-semibold text-sm tracking-wide transition-colors duration-300 inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Strategiegespräch vereinbaren</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
