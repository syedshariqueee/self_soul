import { Link, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ComingSoon() {
  const { pathname } = useLocation();
  const collection = pathname === '/face' ? 'Face' : 'Body';

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#203229]">
      <div className="mx-auto flex min-h-screen w-full max-w-[1366px] flex-col bg-white">
        <Header />
        <section className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#faf5ef] px-6 py-24 text-center sm:px-10 md:min-h-[620px]">
          <div aria-hidden className="pointer-events-none absolute -left-32 -top-36 h-[380px] w-[380px] rounded-full border border-[#d9d9c9]/70 sm:-left-20 sm:-top-44 sm:h-[500px] sm:w-[500px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-52 -right-28 h-[420px] w-[420px] rounded-full border border-[#d9d9c9]/70 sm:-bottom-64 sm:-right-36 sm:h-[560px] sm:w-[560px]" />
          <div className="relative max-w-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#c9d0c2] bg-white/60 text-[#6b7b6b]">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21c0-7 3-12 9-17-1 8-4 13-9 15" />
                <path d="M12 21c0-6-2-10-7-13 0 6 2 10 7 12M12 18c2-3 4-5 7-7M12 16c-2-2-4-4-6-5" />
              </svg>
            </div>
            <p className="mt-7 font-['Montserrat',sans-serif] text-[11px] font-medium uppercase tracking-[0.24em] text-[#6b7b6b] sm:text-xs">
              Self Soul · {collection}
            </p>
            <h1 className="mt-4 font-serif text-5xl font-normal leading-tight text-[#1a3030] sm:text-6xl md:text-7xl">
              Coming Soon
            </h1>
            <div aria-hidden className="mx-auto mt-6 h-px w-16 bg-[#a9b1a4]" />
            <p className="mx-auto mt-6 max-w-lg font-['Montserrat',sans-serif] text-sm leading-7 text-[#536158] sm:text-base">
              Our {collection.toLowerCase()} collection is taking shape. Thoughtful, nature-inspired care is on its way.
            </p>
            <Link
              to="/"
              className="mt-9 inline-flex rounded-full border border-[#6b7b6b] bg-[#6b7b6b] px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-[#41534d]"
            >
              Back to Home
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    </main>
  );
}
