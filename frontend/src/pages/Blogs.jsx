import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Newsletter from '../components/Newsletter';
import { BLOG_POSTS } from '../data/blogPosts';

export default function Blogs() {
  const [featured, ...stories] = BLOG_POSTS;

  return (
    <main className="overflow-x-hidden bg-white text-[#203229]">
      <div className="mx-auto w-full max-w-[1366px] bg-white">
        <Header />

        <section className="bg-[#faf3eb] px-5 py-14 text-center sm:px-8 sm:py-20 md:py-24">
          <p className="font-['Montserrat',sans-serif] text-[11px] font-medium uppercase tracking-[0.2em] text-[#6b7b6b] sm:text-xs">
            The Self Soul Journal
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-normal leading-tight text-[#1a3030] sm:text-5xl md:text-6xl">
            Stories for slower moments
          </h1>
          <p className="mx-auto mt-5 max-w-xl font-['Montserrat',sans-serif] text-sm leading-7 text-[#536158] sm:text-base">
            Notes on bath rituals, thoughtful ingredients, and the small ways we make time for ourselves.
          </p>
        </section>

        <section className="px-5 py-12 sm:px-8 sm:py-16 md:px-12 lg:px-16">
          <div className="mx-auto grid max-w-[1200px] overflow-hidden bg-[#f7efe3] md:grid-cols-2">
            <Link to={`/blogs/${featured.slug}`} className="group relative block aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[420px]">
              <img
                src={featured.image}
                alt="Self Soul body ritual in a natural setting"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="flex flex-col items-start justify-center px-7 py-9 sm:px-10 md:px-12 lg:px-16">
              <p className="font-['Montserrat',sans-serif] text-[10px] font-medium uppercase tracking-[0.18em] text-[#6b7b6b] sm:text-xs">
                Featured · {featured.category}
              </p>
              <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-[#1a3030] sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 font-['Montserrat',sans-serif] text-sm leading-7 text-[#536158]">
                {featured.excerpt}
              </p>
              <p className="mt-4 font-['Montserrat',sans-serif] text-[11px] text-[#788278]">{featured.readTime}</p>
              <Link
                to={`/blogs/${featured.slug}`}
                className="mt-7 inline-flex items-center gap-2 border-b border-[#6b7b6b] pb-1 font-['Montserrat',sans-serif] text-xs font-medium uppercase tracking-[0.1em] text-[#41534d] transition-colors hover:text-[#8a6d50]"
              >
                Read the story <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#fcf8f3] px-5 pb-16 pt-6 sm:px-8 sm:pb-20 md:px-12 lg:px-16">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-col gap-3 border-b border-[#1a3636]/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-['Montserrat',sans-serif] text-[10px] font-medium uppercase tracking-[0.18em] text-[#6b7b6b] sm:text-xs">
                  From the journal
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#1a3030] sm:text-4xl">Explore the stories</h2>
              </div>
              <p className="font-['Montserrat',sans-serif] text-xs text-[#6b756f]">A little inspiration for your everyday rituals</p>
            </div>

            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {stories.map((post) => (
                <article key={post.slug} className="group flex flex-col">
                  <Link to={`/blogs/${post.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-[#eee5d9]">
                    <img
                      src={post.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col items-start pt-5">
                    <p className="font-['Montserrat',sans-serif] text-[10px] font-medium uppercase tracking-[0.16em] text-[#6b7b6b]">
                      {post.category} <span className="px-1.5 text-[#b6b9ad]">·</span> {post.readTime}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-normal leading-snug text-[#1a3030]">
                      <Link to={`/blogs/${post.slug}`} className="transition-colors hover:text-[#8a6d50]">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-3 flex-1 font-['Montserrat',sans-serif] text-[13px] leading-6 text-[#536158]">
                      {post.excerpt}
                    </p>
                    <Link
                      to={`/blogs/${post.slug}`}
                      className="mt-5 border-b border-[#6b7b6b]/60 pb-1 font-['Montserrat',sans-serif] text-[10px] font-medium uppercase tracking-[0.12em] text-[#41534d] hover:border-[#8a6d50] hover:text-[#8a6d50]"
                    >
                      Read article
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#6b7b6b] px-6 py-12 text-center text-white sm:py-14">
          <p className="font-['Montserrat',sans-serif] text-[10px] font-medium uppercase tracking-[0.18em] text-white/80">A ritual, your way</p>
          <h2 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">Find a little time for yourself</h2>
          <Link
            to="/bath"
            className="mt-6 inline-flex rounded-full border border-white/75 px-7 py-2.5 font-['Montserrat',sans-serif] text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#41534d]"
          >
            Explore the bath collection
          </Link>
        </section>

        <Newsletter />
        <Footer />
      </div>
    </main>
  );
}
