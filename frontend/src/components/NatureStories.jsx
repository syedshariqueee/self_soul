import { Link } from 'react-router-dom';

const stories = [
  {
    title: 'Unveiling the symphony of Nature',
    description: 'Organic Works understands that true beauty should not come at the expense of the environment. Every product is crafted with love and care, minimizing its carbon footprint. The true source of strength for the brand is the earth itself, using ingredients sourced from Organic farming. With 99% of its plant-based ingredients derived from sustainable sources, the brand is firmly rooted in Nature’s abundance.',
    image: '/content/1.jpg',
    alt: 'A woman soaking in water among lush green leaves',
    position: 'center 80%',
    panel: 'bg-[#235347] text-[#EBDDD1]',
    copy: 'text-[#D6BC97]',
  },
  {
    title: 'Dive into the world of Organic Works',
    description: 'Elevate your senses with the purity of our secret ingredients, lovingly nurtured by the Scottish landscape. Our commitment to authenticity goes beyond the surface – it’s a dedication to preserving the very essence of the land, ensuring that each fragrance, feel and texture orchestrated into the Organic Works range, is a genuine connection to the heart of Scotland.',
    image: '/content/2.jpg',
    alt: 'Hands cupping water with the words Balance Like Water',
    position: 'center 28%',
    panel: 'bg-[#1B3638] text-[#D6BC97]',
    copy: 'text-[#FDF3EC]',
  },
];

export default function NatureStories() {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2" aria-label="Our nature stories">
      {stories.map((story, index) => (
        <article key={story.title} className="grid md:grid-cols-2">
          <div className={`relative min-w-0 overflow-hidden ${index === 1 ? 'md:order-2' : ''}`}>
            <img
              src={story.image}
              alt={story.alt}
              loading="lazy"
              style={{ objectPosition: story.position }}
              className="h-[280px] w-full object-cover sm:h-[360px] md:absolute md:inset-0 md:h-full"
            />
          </div>
          <div className={`flex min-h-[300px] items-center px-6 py-10 sm:px-10 md:min-h-[min(35.14vw,506px)] md:px-[5.6vw] md:py-12 ${story.panel} ${index === 1 ? 'md:order-1' : ''}`}>
            <div className="w-full max-w-[526px] font-['Montserrat',sans-serif]">
              <h2 className="text-[clamp(22px,1.95vw,28px)] font-medium leading-[1.62]">{story.title}</h2>
              <p className={`mt-3 text-[clamp(12px,0.84vw,14px)] font-normal leading-[1.62] ${story.copy}`}>{story.description}</p>
              <Link to="/our-heritage" className="mt-6 inline-block text-[12px] font-medium underline underline-offset-4 transition-opacity hover:opacity-75">
                Learn More
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
