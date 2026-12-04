import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Newsletter from '../components/Newsletter';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogPosts';

export default function BlogArticle() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <main className="min-h-screen bg-white text-[#203229]">
        <div className="mx-auto flex min-h-screen w-full max-w-[1366px] flex-col">
          <Header />
          <section className="flex flex-1 flex-col items-center justify-center bg-[#faf3eb] px-6 py-24 text-center">
            <p className="font-['Montserrat',sans-serif] text-xs uppercase tracking-[0.18em] text-[#6b7b6b]">Self Soul Journal</p>
            <h1 className="mt-4 font-serif text-4xl font-normal text-[#1a3030]">Story not found</h1>
            <Link to="/blogs" className="mt-6 border-b border-[#6b7b6b] pb-1 font-['Montserrat',sans-serif] text-xs uppercase tracking-[0.12em] text-[#41534d]">
              Back to the journal
            </Link>
          </section>
          <Footer />
        </div>
      </main>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <main className="overflow-x-hidden bg-white text-[#203229]">
      <div className="mx-auto w-full max-w-[1366px] bg-white">
        <Header />

        <article>
          <header className="bg-[#faf3eb] px-5 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-10 md:px-12 md:pb-16">
            <div className="mx-auto max-w-[900px]">
              <Link to="/blogs" className="font-['Montserrat',sans-serif] text-[10px] font-medium uppercase tracking-[0.14em] text-[#6b7b6b] hover:text-[#41534d]">
                ← The Journal
              </Link>
              <p className="mt-8 font-['Montserrat',sans-serif] text-[10px] font-medium uppercase tracking-[0.18em] text-[#6b7b6b] sm:text-xs">
                {post.category} <span className="px-1.5 text-[#b6b9ad]">·</span> {post.readTime}
              </p>
              <h1 className="mt-4 max-w-4xl font-serif text-4xl font-normal leading-tight text-[#1a3030] sm:text-5xl md:text-6xl">
                {post.title}
              </h1>
              <p className="mt-5 max-w-2xl font-['Montserrat',sans-serif] text-sm leading-7 text-[#536158] sm:text-base">
                {post.excerpt}
              </p>
            </div>
          </header>

          <div className="px-5 sm:px-8 md:px-12">
            <img
              src={post.image}
              alt=""
              className="mx-auto -mt-1 block aspect-[16/8] w-full max-w-[1200px] object-cover sm:-mt-2"
            />
          </div>

          <div className="px-5 py-12 sm:px-8 sm:py-16 md:px-12">
            <div className="mx-auto max-w-[720px]">
              {post.sections.map((section) => (
                <section key={section.heading} className="mb-9 last:mb-0">
                  <h2 className="font-serif text-2xl font-normal leading-snug text-[#1a3030] sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 font-['Montserrat',sans-serif] text-[13px] leading-7 text-[#536158] sm:text-sm">
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </section>
              ))}
              <div className="mt-11 border-t border-[#1a3636]/15 pt-6">
                <Link to="/value-sets" className="font-['Montserrat',sans-serif] text-xs font-medium uppercase tracking-[0.12em] text-[#41534d] hover:text-[#8a6d50]">
                  Explore thoughtful bath sets <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-[#fcf8f3] px-5 py-12 sm:px-8 sm:py-16 md:px-12">
          <div className="mx-auto max-w-[1200px]">
            <p className="font-['Montserrat',sans-serif] text-[10px] font-medium uppercase tracking-[0.18em] text-[#6b7b6b]">Keep reading</p>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {relatedPosts.map((item) => (
                <Link key={item.slug} to={`/blogs/${item.slug}`} className="group grid grid-cols-[112px_1fr] gap-4 bg-white p-3 sm:grid-cols-[150px_1fr] sm:gap-5 sm:p-4">
                  <img src={item.image} alt="" className="h-full min-h-[112px] w-full object-cover sm:min-h-[132px]" />
                  <span className="flex flex-col justify-center py-1">
                    <span className="font-['Montserrat',sans-serif] text-[9px] font-medium uppercase tracking-[0.14em] text-[#6b7b6b]">{item.category}</span>
                    <span className="mt-2 font-serif text-xl leading-snug text-[#1a3030] transition-colors group-hover:text-[#8a6d50] sm:text-2xl">{item.title}</span>
                    <span className="mt-3 font-['Montserrat',sans-serif] text-[10px] uppercase tracking-[0.1em] text-[#536158]">Read story →</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Newsletter />
        <Footer />
      </div>
    </main>
  );
}
