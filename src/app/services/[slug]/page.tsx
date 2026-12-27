import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BookOnline from '@/component/BookOnline/BookOnline';
import ApplianceService from '@/component/Svg/ApplianceService';
import { services } from '@/data/data';
import { BUSINESS_PHONE, BUSINESS_PHONE_LINK } from '@/lib/business';
import { BUSINESS_ID, serializeJsonLd } from '@/lib/schema';
import BookingPromo from '@/component/BookingPromo/BookingPromo';
import ServiceScroll from './ServiceScroll';
import './servicedetail.css';

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} | Pro Appliance Express`,
    description: service.introduction.replaceAll('\n\n', ' '),
    alternates: { canonical: `https://www.proapplianceexpress.com/services/${service.slug}` },
  };
}

export default async function ServicesPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  const serviceUrl = `https://www.proapplianceexpress.com/services/${service.slug}`;
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.introduction.replaceAll('\n\n', ' '),
    url: serviceUrl,
    provider: { '@id': BUSINESS_ID },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Massachusetts',
    },
  };

  return (
    <main id="main" className="service-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }}
      />
      <ServiceScroll slug={slug} />

      <div className="service-detail-hero">
        <div className="container">
          <nav className="service-detail-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li aria-current="page">{service.name}</li>
            </ol>
          </nav>

          <div className="service-detail-intro">
            <h1>{service.name}</h1>
            <Image
              className="service-detail-image"
              src={service.imgUrl}
              alt={service.name}
              width={service.imageSize?.width ?? 570}
              height={service.imageSize?.height ?? 435}
              sizes="(min-width: 1400px) 600px, (min-width: 992px) 45vw, 100vw"
              priority
            />
            <div className="service-detail-summary">
              {service.introduction.split('\n\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <BookingPromo />
              <div className="service-detail-actions">
                <BookOnline appliance={service.slug} />
                <a className="service-detail-phone" href={BUSINESS_PHONE_LINK}>
                  <i className="bi bi-telephone" aria-hidden="true" />
                  {BUSINESS_PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {service.sections && (
          <div className="service-detail-sections">
            {service.sections.map(({ title, introduction, items, text, features, steps, faqs }) => (
              <section className="service-detail-card" key={title}>
                <h2>{title}</h2>
                {introduction && <p>{introduction}</p>}
                {items && (
                  <ul className="service-detail-checklist">
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {features && (
                  <ul className="service-detail-features">
                    {features.map(({ title, text }) => (
                      <li key={title}>
                        <h3>{title}</h3>
                        <p>{text}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {steps && (
                  <ol className="service-detail-steps">
                    {steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                )}
                {faqs && (
                  <div className="service-detail-faq">
                    {faqs.map(({ question, answer }) => (
                      <details key={question}>
                        <summary>{question}</summary>
                        <p>{answer}</p>
                      </details>
                    ))}
                  </div>
                )}
                {text && <p>{text}</p>}
              </section>
            ))}
            {service.closing && (
              <div className="service-detail-closing">
                <p>{service.closing}</p>
                <a className="service-detail-phone" href={BUSINESS_PHONE_LINK}>
                  <i className="bi bi-telephone" aria-hidden="true" />
                  {BUSINESS_PHONE}
                </a>
              </div>
            )}
          </div>
        )}

        <nav className="service-detail-related" aria-labelledby="other-repair-services">
          <h2 id="other-repair-services">Other repair services</h2>
          <ul>
            {services.filter(({ slug }) => slug !== service.slug).map(({ slug, name }) => (
              <li key={slug}>
                <Link href={`/services/${slug}`}>
                  <ApplianceService iconKey={slug} width="32px" height="32px" />
                  <span className="service-detail-related-name">{name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
