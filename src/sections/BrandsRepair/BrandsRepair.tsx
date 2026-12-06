import './brandsrepair.css';
import { brands } from '@/data/data';
import BrandLogo from './BrandLogo';

export default function BrandsRepair() {
  return (
    <section className="brands" aria-labelledby="brands-heading">
      <div className="container">
        <header className="brands-heading">
          <p className="brands-eyebrow">Brands</p>
          <h2 id="brands-heading">Trusted Appliance Brands</h2>
          <p>
            We service a wide range of appliance manufacturers. Find your
            brand below, then book a repair with our team.
          </p>
        </header>
        <ul className="brands-grid">
          {brands.map((brand) => (
            <li className="brands-item" key={brand.id}>
              {brand.imgUrl ? (
                <BrandLogo src={brand.imgUrl} name={brand.name} />
              ) : (
                <span className="brands-item-name">{brand.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
