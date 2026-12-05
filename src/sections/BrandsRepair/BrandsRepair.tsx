import './brandsrepair.css';
import { brands } from '@/data/data';
import SectionTitle from '@/component/SectionTitle/SectionTitle';
import BrandLogo from './BrandLogo';

const midpoint = Math.ceil(brands.length / 2);
const brandRows = [brands.slice(0, midpoint), brands.slice(midpoint)];

export default function BrandsRepair() {
  return (
    <section className="brands">
      <div className="container brands-title">
        <SectionTitle tag="Brands" title="Brands We Repair" />
      </div>
      <div className="container">
        <div className="brands-slider">
          {brandRows.map((row, rowIndex) => (
            <ul className="brands-track" key={rowIndex} role="list">
              {[...row, ...row].map((brand, index) => {
                const duplicate = index >= row.length;

                return (
                  <li
                    className="brands-item"
                    key={`${brand.id}-${duplicate}`}
                    aria-hidden={duplicate || undefined}
                  >
                    {brand.imgUrl ? (
                      <BrandLogo src={brand.imgUrl} name={brand.name} decorative={duplicate} />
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
