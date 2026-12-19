import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Newsletter from '../components/Newsletter';
import BrandStoryBanner from '../components/BrandStoryBanner';
import ShopByRitual from '../components/ShopByRitual';
import CleanBeauty from '../components/CleanBeauty';
import HerbalBathBanner from '../components/HerbalBathBanner';
import IngredientHighlights from '../components/IngredientHighlights';
import RecoveryRitual from '../components/RecoveryRitual';
import NatureStories from '../components/NatureStories';
import BrandHighlights from '../components/BrandHighlights';
import InstagramBenefitsStrip from '../components/InstagramBenefitsStrip';
const bathRituals = [
  { title: "Relaxing", img: "/hero section/bath rituals/relaxing.jpg", position: "center 30%", zoom: true, href: "/bath?category=fizz" },
  { title: "Healing", img: "/hero section/bath rituals/healing.jpg", position: "center bottom", href: "/bath?category=salts" },
  { title: "Nourishing", img: "/hero section/bath rituals/nourshing.jpg", position: "center 85%", href: "/bath?category=oils" },
];

const ingredientTags = [
  "100% ingredients",
  "100% cruelty free",
  "Suitable for all skin types",
  "100% vegan",
  "100% curated",
];

const heroHighlights = [
  '100% natural botanicals',
  'Clean Beauty',
  'Plant based Bathcare',
  '100% Organic',
  '100% Pure',
  'Ayurvedic Beauty',
  'Herbal Care',
  'Holistic Self Care',
];

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-[#f7f5f2] pb-8 text-[#203229] md:pb-10">
      <div className="mx-auto w-full max-w-[1366px] bg-white">
        <Header />

        <section className="relative overflow-hidden bg-[#102418]">
          <img
            src="/home/banner.jpeg"
            alt="Renew your body ritual"
            className="block h-[260px] w-full object-cover sm:h-[360px] md:h-[460px] lg:h-[520px]"
          />
        </section>

        <section className="relative left-1/2 w-screen -translate-x-1/2 bg-[#EBDDD1] px-4 py-12 sm:px-6 md:px-10 lg:min-h-[676px]">
          <h3 className="bath-ritual-type text-center text-[36px] text-[#1B3638] md:text-[64px]">
            Bath Rituals
          </h3>
          <div className="mx-auto mt-8 grid max-w-[1232px] justify-items-center gap-4 sm:mt-[42px] sm:grid-cols-3 sm:gap-5 md:gap-8 lg:gap-16">
            {bathRituals.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="group relative aspect-square w-full max-w-[368px] overflow-hidden rounded-[12px] bg-[#e8e4dc]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  style={{ objectPosition: item.position }}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 ${item.zoom ? 'scale-[1.08] group-hover:scale-[1.12]' : 'group-hover:scale-105'}`}
                />
                <p className="bath-ritual-type absolute inset-0 flex items-center justify-center text-[clamp(28px,4.45vw,64px)] text-[#EBDDD1]">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="relative left-1/2 flex min-h-[240px] w-screen -translate-x-1/2 items-center justify-center bg-[#E4D4B5] px-6 py-10 text-center text-[#1B3638] md:min-h-[300px]">
          <div className="w-full max-w-[1266px]">
            <h2 className="bath-ritual-type text-[36px] md:text-[55px]">
              We honour the lost art of Bathing
            </h2>
            <p className="mx-auto mt-4 w-full max-w-[1266px] font-['Montserrat',sans-serif] text-base font-medium leading-[1.62] tracking-normal md:text-[18px]">
              A time when bathing was more than cleansing; it was a sacred practice of nurturing, restoring and reconnecting with oneself. Inspired by the wisdom of Ayurveda and the healing language of botanicals, we bring forgotten traditions into modern living. Through herbs, flowers, oils and mindful rituals, we invite you to slow down, reconnect with nature and rediscover the beauty of bathing.
            </p>
          </div>
        </section>

        <section
          className="w-screen max-w-[100vw] shrink-0"
          style={{
            marginLeft: "calc(50% - 50vw)",
            marginRight: "calc(50% - 50vw)",
          }}
        >
          <div className="grid w-full grid-cols-1 md:grid-cols-2">
            {[
              { title: 'Botanical Bath Set', image: '/hero section/New folder/botalical.jpg' },
              { title: 'Wellness Set', image: '/hero section/New folder/wellness set.png' },
            ].map((set) => (
              <div key={set.title} className="relative aspect-square overflow-hidden bg-[#1B3638]">
                <img src={set.image} alt={set.title} className={`absolute inset-0 h-full w-full object-cover ${set.title === 'Botanical Bath Set' ? 'scale-[1.08]' : ''}`} />
                <div className="absolute inset-x-0 bottom-0 flex h-[34.4%] items-end justify-center bg-linear-to-t from-[#1B3638] via-[#1B3638]/65 to-transparent px-3 pb-[5%]">
                  <h2 className="bath-ritual-type text-center text-[clamp(24px,5.9vw,85px)] text-[#EBDDD1]" style={{ lineHeight: 0.98 }}>{set.title}</h2>
                </div>
              </div>
            ))}
          </div>
          <div className="flex min-h-[120px] items-center justify-center bg-[#1B3638] px-6 py-6 text-center font-['Montserrat',sans-serif] text-[clamp(20px,3.125vw,45px)] font-normal leading-[1.2] tracking-normal text-[#D6BC97] md:min-h-[208px]">
            Melt away your stress, Sleep Deeper, Feel like you again.
          </div>
        </section>

        <ShopByRitual />

        <div className="relative left-1/2 flex h-14 w-screen -translate-x-1/2 items-center overflow-hidden bg-[#1B3638] text-white sm:h-[88px]">
          <div className="flex w-max shrink-0 animate-[marquee_30s_linear_infinite] font-['Montserrat',sans-serif] text-base font-medium leading-[1.2] sm:text-2xl motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
                {heroHighlights.map((highlight) => <span key={highlight} className="whitespace-nowrap">{highlight}</span>)}
              </div>
            ))}
          </div>
        </div>


        <section className="bg-[#e8e8e8]">
          <div className="flex min-h-[260px] w-full items-center justify-center font-['Montserrat',sans-serif] text-lg font-medium text-[#1a3030] sm:min-h-[320px] sm:text-xl">
            Video
          </div>
        </section>

        <CleanBeauty />

        <HerbalBathBanner />
        <IngredientHighlights />
        <RecoveryRitual />
        <NatureStories />
        <BrandHighlights />


        <section className="bg-[#f7efe3] pt-20 pb-6">
          <div className="flex flex-col items-center">
            <h3 className="mb-10 font-medium text-[#1a3636] text-lg sm:text-[22px]">
              <a
                href="https://www.instagram.com/selfsoul_sanctuary?igsh=MXdjZ2N1ejh5c3R2Zg=="
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                @selfsoul_sanctuary
              </a>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 px-6 w-full max-w-[1100px] mx-auto mb-10">
              {[
                '759558792_18098578637610588_7922492707522944041_n.jpg',
                '760444082_18098743145610588_9039294797293029443_n.jpg',
                '775458352_18101339273610588_5765228651176655486_n.jpg',
                '776498109_18101339369610588_5279283992594184228_n.jpg',
              ].map((image, index) => (
                <div key={image} className="aspect-square w-full overflow-hidden">
                  <img 
                    src={`/instagram_runner/${image}`} 
                    alt={`Self Soul Instagram post ${index + 1}`} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>

        </section>

        <InstagramBenefitsStrip />

        <BrandStoryBanner imageSrc="/footer-banner/homebanner.png" />
        <Newsletter />
        <Footer />
      </div>
    </main>
  );
}
