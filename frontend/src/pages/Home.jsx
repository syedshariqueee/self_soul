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
  { title: "Relaxing", img: "/home/relaxing.jpeg", href: "/bath?category=fizz" },
  { title: "Healing", img: "/home/healing.jpeg", href: "/bath?category=salts" },
  { title: "Nourishing", img: "/home/nourishing.jpeg", href: "/bath?category=oils" },
];

const ingredientTags = [
  "100% ingredients",
  "100% cruelty free",
  "Suitable for all skin types",
  "100% vegan",
  "100% curated",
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

        <ShopByRitual />

        <section className="bg-[#faf3eb] px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-16 lg:px-14">
          <h3 className="text-center font-['Montserrat',sans-serif] text-2xl font-medium tracking-tight text-[#1a3030] sm:text-3xl md:text-[32px]">
            Bath Rituals
          </h3>
          <div className="mx-auto mt-8 grid max-w-[1200px] justify-items-center gap-4 sm:mt-10 sm:grid-cols-3 sm:gap-5 md:gap-6">
            {bathRituals.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="group relative aspect-square w-full max-w-[368px] overflow-hidden rounded-[12px] bg-[#e8e4dc]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full scale-105 object-cover blur-[2.6px] transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 bg-black/[0.28]"
                  aria-hidden
                />
                <p className="absolute inset-0 flex items-center justify-center font-['Montserrat',sans-serif] text-xl font-medium text-white sm:text-2xl">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section
          className="w-screen max-w-[100vw] shrink-0"
          style={{
            marginLeft: "calc(50% - 50vw)",
            marginRight: "calc(50% - 50vw)",
          }}
        >
          <div className="flex w-full flex-col gap-0 md:h-[560px] md:min-h-[560px] md:flex-row">
            <img
              src="/home/two.jpeg"
              alt="Organic works products in a natural setting"
              className="block aspect-[4/3] w-full bg-[#102418] object-fill md:aspect-auto md:h-full md:w-1/2 md:min-h-0"
            />
            <img
              src="/home/twoimages.jpeg"
              alt="Hair care benefits"
              className="block aspect-[4/3] w-full bg-[#102418] object-fill md:aspect-auto md:h-full md:w-1/2 md:min-h-0"
            />
          </div>
        </section>

        <section className="bg-[#6b7b6b] px-4 py-8 sm:px-6 md:px-10 md:py-10 lg:px-14">
          <div className="mx-auto flex min-h-[208px] max-w-[1440px] flex-col items-center justify-center text-center text-white">
            <h2 className="font-['Montserrat',sans-serif] text-xs font-medium uppercase tracking-[0.12em] sm:text-sm md:text-[15px]">
              Clinically approved, clean beauty
            </h2>
            <p className="mt-3 max-w-[920px] font-['Montserrat',sans-serif] text-[11px] leading-[1.65] text-white/95 sm:text-xs sm:leading-relaxed md:text-[13px] md:leading-7">
            Expertly formulated and clinically tested for all skin types, our products deliver a gentle yet indulgent experience that supports healthy, balanced skin. 
            </p>
          </div>
        </section>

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

        <section className="bg-[#f7efe3] pt-20">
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
