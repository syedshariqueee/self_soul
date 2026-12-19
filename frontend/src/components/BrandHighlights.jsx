import { Link } from 'react-router-dom';

const highlights = [
  {
    image: '/brand-cards/bathhouse.png',
    alt: 'A wooden heritage bathhouse with sunlight falling across the pool',
    title: 'The luxury of a bathhouse, at home',
    label: 'Inspired by heritage bathhouses',
    description: 'Each blend is inspired by bathing traditions from Japan, Iceland, Egypt and Taiwan, where families gathered to rest and restore in teas, herbs and natural minerals for generations.',
  },
  {
    image: '/brand-cards/botanicals.png',
    alt: 'A team preparing botanical blends in a bathhouse workshop',
    title: 'Small batches. Premium botanicals.',
    label: 'Made fresh in Toronto',
    description: 'We tested over 500 tea and plant ingredients to find the ones worth keeping. Every batch is hand-blended in small batches by our team in Toronto.',
  },
  {
    image: '/brand-cards/founder.png',
    alt: 'Helen, the founder',
    title: 'Hi, I’m Helen',
    label: 'From our founder',
    description: 'I grew up visiting bathhouses, where families gathered to rest and restore in teas, herbs and natural minerals. Inoki brings that ritual home, so you can make space to slow down, anytime, any weeknight.',
  },
];

export default function BrandHighlights() {
  return (
    <section aria-label="Discover our brand" className="relative left-1/2 w-screen -translate-x-1/2 bg-[#eeebdf] px-6 py-10 text-[#1B3638] sm:px-10 md:px-[3.1vw] md:py-[4.3vw]">
      <div className="mx-auto grid max-w-[1440px] gap-8 md:grid-cols-3">
        {highlights.map((item, index) => (
          <article key={item.title}>
            <img src={item.image} alt={item.alt} loading="lazy" className="aspect-square w-full rounded-[14px] object-cover" />
            <h2 className="bath-ritual-type mt-4 text-[clamp(24px,2.05vw,32px)] leading-[1.12]">{item.title}</h2>
            <p className="mt-3 font-['Montserrat',sans-serif] text-[13px] font-semibold uppercase leading-[1.4]">{item.label}</p>
            <p className="mt-2 font-['Montserrat',sans-serif] text-[14px] font-medium leading-[1.55]">{item.description}</p>
            {index === 2 && (
              <Link to="/our-heritage" className="mt-4 inline-block font-['Montserrat',sans-serif] text-[12px] font-medium uppercase tracking-wide hover:underline">
                Read our story <span aria-hidden="true">→</span>
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
