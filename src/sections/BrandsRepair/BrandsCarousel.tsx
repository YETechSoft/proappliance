import { brands } from '@/data/data';
import SectionTitle from '@/component/SectionTitle/SectionTitle';
import BrandLogo from './BrandLogo';
import './brandscarousel.css';

const midpoint = Math.ceil(brands.length / 2);
const brandRows = [brands.slice(0, midpoint), brands.slice(midpoint)];

export default function BrandsCarousel() {
  return (
    <section className="home-brands" aria-label="Brands we repair">
      <div className="container">
        <div className="home-brands-title">
          <SectionTitle tag="Brands" title="Brands We Repair" />
        </div>
        <div className="home-brands-slider">
          {brandRows.map((row, rowIndex) => (
            <ul className="home-brands-track" key={rowIndex}>
              {[...row, ...row].map((brand, index) => {
                const duplicate = index >= row.length;

                return (
                  <li
                    className="home-brands-item"
                    key={`${brand.id}-${duplicate}`}
                    aria-hidden={duplicate || undefined}
                  >
                    {brand.imgUrl ? (
                      <BrandLogo src={brand.imgUrl} name={brand.name} />
                    ) : (
                      <span className="brands-item-name">{brand.name}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
