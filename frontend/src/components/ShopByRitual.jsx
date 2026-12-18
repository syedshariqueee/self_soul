import { Link } from 'react-router-dom';

const rituals = [
  { name: 'Eucalyptus Elixir', caption: 'The Forest Bath Ritual', image: 'Eucalyptus_Elixir.png', slug: 'eucalume-complete-ritual' },
  { name: 'Lavender Reverie', caption: 'The Essence of Calm', image: 'Lavender_Reverie.png', slug: 'lavender-lune-complete-ritual' },
  { name: 'Golden Sanctuary', caption: 'The Wildflower Bath', image: 'Golden_Sanctuary.png', slug: 'marigold-complete-ritual' },
  { name: 'Moonlit Bloom', caption: 'The Garden of Serenity', image: 'Moonlit Bloom.png', slug: 'mogra-complete-ritual' },
  { name: 'Warm Embrace', caption: 'The Woodland Indulgence', image: 'Warm_Embrace.png', slug: 'coffee-complete-ritual' },
];

export default function ShopByRitual() {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 bg-[#EBDDD1] px-5 py-12 text-[#1B3638] sm:px-8 md:py-16 lg:px-12 lg:py-20" aria-labelledby="shop-by-ritual-title">
      <h2 id="shop-by-ritual-title" className="bath-ritual-type text-center text-[clamp(36px,4.45vw,64px)]">
        Shop by Ritual
      </h2>
      <div className="mx-auto mt-8 grid max-w-[1336px] grid-cols-2 justify-center gap-x-4 gap-y-9 sm:mt-12 sm:grid-cols-3 sm:gap-x-6 lg:mt-16 lg:grid-cols-5 lg:gap-x-10">
        {rituals.map((ritual) => (
          <article key={ritual.name} className="flex min-w-0 flex-col items-center text-center">
            <Link to={`/value-sets/${ritual.slug}`} className="block aspect-square w-full overflow-hidden rounded-[12px] bg-[#ddcbbd]" aria-label={`Shop ${ritual.name}`}>
              <img
                src={`/home_section/${encodeURIComponent(ritual.image)}`}
                alt=""
                className="h-full w-full object-cover object-[center_30%]"
                loading="lazy"
              />
            </Link>
            <h3 className="bath-ritual-type mt-3 w-full border-b border-[#1B3638]/55 pb-1 text-[clamp(17px,1.9vw,28px)]">
              {ritual.name}
            </h3>
            <p className="mt-1 font-['Montserrat',sans-serif] text-[11px] font-medium leading-[1.4] sm:text-[13px] lg:text-[15px]">
              {ritual.caption}
            </p>
            <Link
              to={`/value-sets/${ritual.slug}`}
              className="mt-4 flex min-h-[44px] w-full max-w-[179px] items-center justify-center rounded-full bg-[#1B3638] px-3 font-['Montserrat',sans-serif] text-[12px] font-medium text-[#EBDDD1] transition-colors hover:bg-[#304d4b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3638] sm:mt-5 lg:min-h-[51px] lg:text-[18px]"
            >
              <span className="text-[#EBDDD1]">SHOP NOW</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
