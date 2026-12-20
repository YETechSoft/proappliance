import './blog.css';
import { blogsShort } from '@/data/data';
import Image from 'next/image';
import Link from 'next/link';
import BookOnline from '@/component/BookOnline/BookOnline';

const pageUrl = 'https://www.proapplianceexpress.com/blog';

export const metadata = {
  alternates: { canonical: pageUrl },
  title: 'Blog | Appliance Repair Tips & News | Pro Appliance Express',
  description:
    'Explore expert appliance repair tips, maintenance advice, and the latest updates from Pro Appliance Express. Stay informed and keep your home running smoothly!',
  keywords: [
    'Appliance repair blog',
    'Home appliance maintenance',
    'DIY appliance tips',
    'Refrigerator repair advice',
    'Washer and dryer care',
    'Oven troubleshooting tips',
    'Appliance news Boston',
    'Pro Appliance Express blog',
  ],
  openGraph: {
    title: 'Blog | Appliance Repair Tips & News',
    description:
      'Useful tips and updates on appliance care and repair. Learn from the experts at Pro Appliance Express.',
    url: pageUrl,
    type: 'website',
    siteName: 'Pro Appliance Express',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Appliance Repair Blog - Pro Appliance Express',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | Appliance Repair Tips & News | Pro Appliance Express',
    description:
      'Stay updated with expert advice on appliance maintenance and repairs from our Boston-based professionals.',
    images: ['/og-image.jpg'],
  },
};

export default function Blog() {
  return (
    <main id="main" className="blog-page">
      <div className="blog-page-hero">
        <div className="container">
          <nav className="blog-page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true" />
            <span aria-current="page">Blog</span>
          </nav>

          <div className="blog-page-intro">
            <h1>Appliance Care &amp; Repair Insights</h1>
            <Image
              className="blog-page-photo"
              src="/assets/img/blog-img/blog-2.jpg"
              alt="Refrigerator maintenance and repair"
              width={570}
              height={435}
              sizes="(min-width: 1400px) 625px, (min-width: 992px) 46vw, (min-width: 768px) 720px, 100vw"
              priority
            />
            <div className="blog-page-summary">
              <p>
                Practical appliance care tips, troubleshooting guides, and
                expert advice from the Pro Appliance Express team.
              </p>
              <div className="blog-page-actions">
                <BookOnline />
                <Link className="blog-page-services-link" href="/services">
                  Explore our services
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="blog" aria-labelledby="blog-list-heading">
        <div className="container">
          <header className="blog-list-heading">
            <p className="blog-list-eyebrow">From our experts</p>
            <h2 id="blog-list-heading">Latest articles</h2>
          </header>
          <div className="blog-grid">
            {blogsShort.map((blogItem) => (
              <article className="blog-item" key={blogItem.id}>
                <Link
                  className="blog-item-img"
                  href={`/blog/${blogItem.slug}`}
                  aria-label={`Read ${blogItem.title}`}
                >
                  <Image
                    src={blogItem.imgUrl}
                    alt={blogItem.title}
                    width={570}
                    height={435}
                    sizes="(min-width: 992px) 50vw, (min-width: 600px) 50vw, 100vw"
                  />
                </Link>
                <div className="blog-item-content">
                  <time className="blog-item-date">{blogItem.date}</time>
                  <h3 className="blog-item-title">
                    <Link href={`/blog/${blogItem.slug}`}>
                      {blogItem.title}
                    </Link>
                  </h3>
                  <p className="blog-item-desc">{blogItem.desc}</p>
                  <Link className="blog-item-link" href={`/blog/${blogItem.slug}`}>
                    Read article
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
