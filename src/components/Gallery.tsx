import React, { useState } from 'react';
import { Camera, Eye, X, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryItem } from '../types';

export default function Gallery() {
  const items: GalleryItem[] = [
    {
      id: 'lion-jacket',
      title: 'Lion Spirit Streetwear',
      category: 'studio',
      imageSrc: '/src/assets/images/333443224_1801036270280752_1850853840941830305_n.jpg',
      description: 'High-fashion urban look featuring a custom embroidered lion jacket and bold streetwear aesthetic.',
    },
    {
      id: 'red-bomber',
      title: 'Crimson Bomber Style',
      category: 'studio',
      imageSrc: '/src/assets/images/485768201_3797655857155412_7994387423460490805_n.jpg',
      description: 'Clean, sharp studio portrait showcasing the signature red and white bomber jacket look.',
    },
    {
      id: 'fake-bass-promo',
      title: 'FAKE BASS Event Promo',
      category: 'logo',
      imageSrc: '/src/assets/images/619995422_4092127991041529_4901284236611880364_n.jpg',
      description: 'Official promotional artwork for the FAKE BASS event featuring a high-energy yellow and black contrast.',
    },
    {
      id: 'amnesia-blue-set',
      title: 'Amnesia Neon Vibes',
      category: 'live',
      imageSrc: '/src/assets/images/f2d1be70-a513-4fc0-bf98-50c9dc826842.jpeg',
      description: 'Live action shot under the deep blue neon lights of Amnesia, capturing the essence of the after-hours vibe.',
    },
    {
      id: 'redmouth-stage',
      title: 'Redmouth Stage Presence',
      category: 'live',
      imageSrc: '/src/assets/images/466483854_17891624688105337_4211504984916823643_n.jpg',
      description: 'Dominating the stage with the signature red backdrop, blending heavy beats with intense energy.',
    },
    {
      id: 'chrome-branding',
      title: 'Industrial Chrome Logo',
      category: 'logo',
      imageSrc: '/src/assets/images/golfdj_chrome_logo_1783170840246.jpg',
      description: 'Cutting-edge cyber-industrial brand art featuring a metallic chrome finish and bold red accents.',
    },
  ];

  const [activeFilter, setActiveFilter] = useState<'all' | 'live' | 'studio' | 'logo'>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = activeFilter === 'all'
    ? items
    : items.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-brand-dark/95 border-b border-white/5 relative">
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-brand-red/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-red mb-2 block">
            Media & Design
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            PROMO SHOWCASE
          </h2>
          <p className="text-xs sm:text-sm font-mono text-gray-400 tracking-wider uppercase mt-2">
            Explore the official branding concepts and stage photos of DJ GolfRedmouth
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center gap-3 mb-12">
          {['all', 'live', 'studio', 'logo'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono uppercase tracking-wider transition-colors cursor-pointer border ${
                activeFilter === filter
                  ? 'bg-brand-red text-white border-brand-red font-bold'
                  : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:bg-white/10'
              }`}
            >
              {filter === 'logo' ? 'Branding' : filter}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative rounded-2xl overflow-hidden glass-panel border border-white/10 cursor-pointer aspect-video shadow-xl"
            >
              {/* Image element */}
              <img
                src={item.imageSrc}
                alt={item.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-out scale-100 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Cover Fade Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Overlay hover details */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
                <span className="text-[9px] font-mono tracking-widest text-brand-red uppercase mb-1">
                  {item.category === 'logo' ? 'Branding Artwork' : `${item.category} media`}
                </span>
                <h4 className="font-display font-black text-white text-lg tracking-wide group-hover:text-brand-red transition-colors duration-300">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-400 leading-tight mt-1 max-w-sm overflow-hidden text-ellipsis line-clamp-2">
                  {item.description}
                </p>
              </div>

              {/* Top-right zoom action button */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-brand-dark/60 backdrop-blur-sm border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Eye className="w-4.5 h-4.5 text-white" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Full screen interactive Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-dark/95 flex items-center justify-center p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Close button click overlay */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedItem(null)} />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative max-w-4xl w-full glass-panel rounded-3xl overflow-hidden border border-white/15 shadow-2xl z-10 flex flex-col"
            >
              {/* Close Button top-right */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-brand-dark/75 border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Visual Image container */}
                <div className="md:col-span-8 bg-black flex items-center justify-center relative aspect-video md:aspect-auto md:h-[500px]">
                  <img
                    src={selectedItem.imageSrc}
                    alt={selectedItem.title}
                    className="max-h-full max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info and tags sidebar details */}
                <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between h-auto md:h-[500px] border-t md:border-t-0 md:border-l border-white/10">
                  <div>
                    <span className="px-2.5 py-1 rounded-full bg-brand-red/10 border border-brand-red/35 text-[10px] font-mono uppercase tracking-widest text-brand-red inline-block mb-4">
                      {selectedItem.category}
                    </span>
                    <h3 className="font-display font-extrabold text-white text-xl sm:text-2xl tracking-wide leading-tight mb-3">
                      {selectedItem.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/5 font-mono text-[11px] text-gray-500">
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <span>Credit</span>
                      <span className="text-white">DJ GolfRedmouth Portfolio</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <span>Dimensions</span>
                      <span className="text-white">Professional Resolution</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span>Usage Rights</span>
                      <span className="text-white">Press & Event Promo Only</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
