import Link from 'next/link';
import { services as featuredServices } from '@/data/icondata';
import { services as serviceDetails } from '@/data/data';
import ApplianceService from '@/component/Svg/ApplianceService';
import { toApplianceKey } from '@/lib/booking';
import type { ApplianceTypeOption } from '@/lib/booking';
import ServicesCarousel from './ServicesCarousel';
import ServiceCardMedia from './ServiceCardMedia';
import './ourservices.css';

interface OurServicesProps {
  directory?: boolean;
  applianceTypes?: ApplianceTypeOption[];
}

const detailsBySlug = new Map(serviceDetails.map(service => [service.slug, service]));

export default function OurServices({ directory = false, applianceTypes }: OurServicesProps) {
  const services = applianceTypes?.map(({ name, iconKey }) => {
    const slug = toApplianceKey(name);
    const detail = detailsBySlug.get(slug);
    return {
      id: name,
      name,
      icon: <ApplianceService iconKey={iconKey} />,
      image: detail?.imgUrl,
      link: detail ? `/services/${slug}` : `/book-online?appliance=${encodeURIComponent(slug)}`,
      action: detail?.name ?? `Book ${name} repair online`,
    };
  }) ?? featuredServices.map(service => ({
    ...service,
    image: detailsBySlug.get(toApplianceKey(service.name))?.imgUrl,
    action: detailsBySlug.get(toApplianceKey(service.name))?.name ?? `${service.name} Repair`,
  }));

  return (
    <section className="service-catalog" aria-labelledby="service-catalog-title">
      <div className="container">
        <header className="service-catalog-heading">
          <div>
            <h2 id="service-catalog-title">{directory ? 'Find your appliance' : 'Appliance repair services'}</h2>
            <p>Choose your appliance to see repair details or book a technician.</p>
          </div>
          {!directory && (
            <Link className="service-catalog-all-link" href="/services">
              View all services <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
          )}
        </header>

        <ServicesCarousel directory={directory}>
          {services.map(({ id, name, icon, image, link, action }) => (
            <Link key={id} href={link} className="service-catalog-card" draggable={false}>
              <ServiceCardMedia image={image} icon={icon} />
              <div className="service-catalog-card-body">
                <h3>{name}</h3>
                <span className="service-catalog-action">
                  {action}
                  <span className="service-catalog-action-icon" aria-hidden="true">
                    <i className="bi bi-arrow-up-right" />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </ServicesCarousel>
      </div>
    </section>
  );
}
