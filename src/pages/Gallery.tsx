import { useState } from 'react';
import { X } from 'lucide-react';
import chargerCollection from '@/assets/gallery/IMG_2752.png';
import coilAssemblyOne from '@/assets/gallery/IMG_2750.png';
import newBlueCharger from '@/assets/gallery/IMG_2743.png';
import newCompressorPair from '@/assets/gallery/IMG_2744.png';
import newPumaCompressors from '@/assets/gallery/IMG_2746.png';
import blueChargerDetail from '@/assets/gallery/IMG_2745.png';
import blueChargerAlternate from '@/assets/gallery/IMG_2747.png';
import turquoiseCompressorPair from '@/assets/gallery/IMG_2753.png';
import airCompressor from '@/assets/gallery/IMG_2749.png';
import dualCharger from '@/assets/gallery/IMG_2748.png';
import redCharger from '@/assets/gallery/IMG_2739.png';
import chargerGroup from '@/assets/gallery/IMG_2740.png';
import wrappedCharger from '@/assets/gallery/IMG_2741.png';
import twinCharger from '@/assets/gallery/IMG_2742.png';
import mma500BlueWelder from '@/assets/gallery/IMG_2848.png';
import arc350OrangeWelder from '@/assets/gallery/IMG_2851.png';
import arc400RedWelder from '@/assets/gallery/IMG_2849.png';
import compactRedWelderTop from '@/assets/gallery/IMG_2850.png';
import dualDialRedWelder from '@/assets/gallery/IMG_2847.png';

type Category = 'All' | 'Chargers' | 'Welding Machines' | 'Compressors' | 'Components';

type GalleryPhoto = {
  id: string;
  title: string;
  description: string;
  date: string;
  category: Exclude<Category, 'All'>;
  image: string;
  transparent?: boolean;
};

const CATEGORIES: Category[] = ['All', 'Chargers', 'Welding Machines', 'Compressors', 'Components'];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: '01', title: 'Six-Unit Blue Charger Stack', description: 'A coordinated stack of six blue LTS charger cabinets.', date: '2026-03-09', category: 'Chargers', image: chargerCollection, transparent: true },
  { id: '02', title: 'Coil Assembly', description: 'Detailed copper coil assembly with labeled connections.', date: '2026-03-21', category: 'Components', image: coilAssemblyOne, transparent: true },
  { id: '03', title: 'PUMA Air Compressor', description: 'Compact red PUMA air compressor prepared for workshop service.', date: '2026-04-02', category: 'Compressors', image: airCompressor, transparent: true },
  { id: '04', title: 'Dual Charger System', description: 'Twin green-faced charger system with precision control panels.', date: '2026-04-11', category: 'Chargers', image: dualCharger, transparent: true },
  { id: '05', title: 'Stacked Red Charger Pair', description: 'Two stacked red LTS charging cabinets built for heavy-duty use.', date: '2026-04-18', category: 'Chargers', image: redCharger, transparent: true },
  { id: '06', title: 'Four-Unit Red Charger Set', description: 'Four red-framed charger units arranged as a complete set.', date: '2026-04-25', category: 'Chargers', image: chargerGroup, transparent: true },
  { id: '07', title: 'Wrapped Delivery Unit', description: 'A protected charger unit wrapped and prepared for delivery.', date: '2026-05-03', category: 'Chargers', image: wrappedCharger, transparent: true },
  { id: '08', title: 'Twin Red Charger Build', description: 'Two finished red LTS cabinets with matching front detailing.', date: '2026-05-10', category: 'Chargers', image: twinCharger, transparent: true },
  { id: '09', title: 'Twin Red Charger Cabinets', description: 'Side-by-side red LTS charger cabinets with dual meters.', date: '2026-05-17', category: 'Chargers', image: newBlueCharger, transparent: true },
  { id: '10', title: 'Blue LTS Charger Cabinet', description: 'A finished blue LTS charger cabinet with precision meters.', date: '2026-05-24', category: 'Chargers', image: newCompressorPair, transparent: true },
  { id: '11', title: 'Red & Turquoise PUMA Compressor Pair', description: 'A red and turquoise PUMA air compressor pair.', date: '2026-05-31', category: 'Compressors', image: newPumaCompressors, transparent: true },
  { id: '12', title: 'Blue Charger Detail', description: 'A detailed blue and white LTS charger cabinet.', date: '2026-06-07', category: 'Chargers', image: blueChargerDetail, transparent: true },
  { id: '13', title: 'Wheeled Blue LTS Charger Cabinet', description: 'A mobile blue LTS charger cabinet with refined front detailing.', date: '2026-06-14', category: 'Chargers', image: blueChargerAlternate, transparent: true },
  { id: '14', title: 'Turquoise Compressor Pair', description: 'A matching pair of turquoise PUMA air compressors.', date: '2026-06-21', category: 'Compressors', image: turquoiseCompressorPair, transparent: true },
  { id: '15', title: 'LTS MMA-500A DC Inverter Welder', description: 'Heavy-duty blue LTS MMA-500A inverter welder with digital display and dual control dials.', date: '2026-06-28', category: 'Welding Machines', image: mma500BlueWelder, transparent: true },
  { id: '16', title: 'LTS ARC-350 Inverter Welder', description: 'Compact orange LTS ARC-350 inverter welding machine with digital current meter.', date: '2026-07-05', category: 'Welding Machines', image: arc350OrangeWelder, transparent: true },
  { id: '17', title: 'LTS ARC-400 Inverter Welder', description: 'Rugged red LTS ARC-400 inverter welder with reinforced corner bumpers.', date: '2026-07-12', category: 'Welding Machines', image: arc400RedWelder, transparent: true },
  { id: '18', title: 'LTS Compact Inverter Welder (Top View)', description: 'Portable red and light-grey LTS inverter welding unit with heavy-duty top handle.', date: '2026-07-19', category: 'Welding Machines', image: compactRedWelderTop, transparent: true },
  { id: '19', title: 'LTS Dual-Dial Inverter Welder', description: 'Red and light-grey LTS inverter welder featuring a digital meter and dual adjustment knobs.', date: '2026-07-26', category: 'Welding Machines', image: dualDialRedWelder, transparent: true },
];

export default function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredPhotos =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  return (
    <>
      <section className="bg-ink-950 pb-20 pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="reveal-up max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-ultra-wide text-gold-400">Portfolio</span>
            <h1 className="gold-line mt-4 text-5xl text-cream-50 lg:text-7xl">Gallery</h1>
            <p className="mt-8 text-lg leading-relaxed text-cream-100/60">View our latest work</p>
          </div>
        </div>
      </section>

      <section className="bg-cream-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-wrap gap-3">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`border px-5 py-2.5 text-xs font-medium uppercase tracking-ultra-wide transition-all duration-300 ${
                    isActive
                      ? 'border-ink-950 bg-ink-950 text-gold-400 shadow-sm'
                      : 'border-ink-200 bg-white text-ink-700 hover:border-gold-400 hover:text-ink-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo, index) => (
              <article
                key={photo.id}
                className="group cursor-pointer border border-ink-200/70 bg-white p-3 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold-400/70 hover:shadow-xl hover:shadow-ink-950/10"
                style={{ transitionDelay: `${index * 35}ms` }}
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className={`h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105 ${photo.transparent ? 'p-3' : ''}`}
                  />
                </div>
                <div className="px-2 pb-2 pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs uppercase tracking-ultra-wide text-gold-600">{photo.date}</p>
                    <span className="text-[10px] uppercase tracking-wider text-ink-400">{photo.category}</span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl text-ink-800">{photo.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{photo.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/95 p-6 backdrop-blur-sm" onClick={() => setSelectedPhoto(null)}>
          <div className="relative w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <button onClick={() => setSelectedPhoto(null)} className="absolute -right-2 -top-12 text-cream-50 transition-colors hover:text-gold-300" aria-label="Close photo preview">
              <X size={28} />
            </button>
            <img src={selectedPhoto.image} alt={selectedPhoto.title} className="max-h-[72vh] w-full object-contain" />
            <div className="mt-5 text-center">
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/95 p-6 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -right-2 -top-12 text-cream-50 transition-colors hover:text-gold-300"
              aria-label="Close photo preview"
            >
              <X size={28} />
            </button>
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              className="max-h-[72vh] w-full object-contain"
            />
            <div className="mt-5 text-center">
              <p className="text-xs uppercase tracking-ultra-wide text-gold-300">
                {selectedPhoto.date} • {selectedPhoto.category}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-cream-50">
                {selectedPhoto.title}
              </h2>
              <p className="mt-2 text-cream-100/60">
                {selectedPhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}