import { Link, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ComingSoon() {
  const { pathname } = useLocation();
  const collection = pathname === '/face' ? 'Face' : 'Body';

  return (
    <main className="min-h-screen bg-[#f7f5f2] px-4 py-6 text-[#203229] sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-[1366px] flex-col bg-white">
        <Header />
        <section className="flex flex-1 items-center justify-center px-6 py-20 text-center">
          <div className="max-w-xl">
            <p className="font-['Montserrat',sans-serif] text-xs font-medium uppercase tracking-[0.24em] text-[#758276]">
              Self Soul {collection}
            </p>
            <h1 className="mt-5 font-['Montserrat',sans-serif] text-4xl font-semibold text-[#41534d] sm:text-5xl">
              Coming Soon
            </h1>
            <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#667168]">
              Our {collection.toLowerCase()} collection is on its way. We can’t wait to share it with you.
            </p>
            <Link
              to="/"
              className="mt-8 inline-flex rounded-full border border-[#41534d] bg-[#41534d] px-7 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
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
