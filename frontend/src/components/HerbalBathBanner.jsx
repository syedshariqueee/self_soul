import { Link } from 'react-router-dom';
import './HerbalBathBanner.css';

export default function HerbalBathBanner() {
  return (
    <section className="herbal-bath-banner" aria-labelledby="herbal-bath-title">
      <div className="herbal-bath-banner__inner">
        <div className="herbal-bath-banner__glass">
          <div className="herbal-bath-banner__copy">
            <h2 id="herbal-bath-title" className="bath-ritual-type">Where nature meets the art of bathing<span className="font-['Montserrat',sans-serif]">.</span></h2>
            <p>
              Immerse yourself in the gentle embrace of nature with our Herbal Bathing Soak. A thoughtful blend of botanical ingredients, aromatic herbs, and natural elements, crafted to turn your bathing ritual into a serene escape. Let the delicate aromas, soothing textures, and botanical goodness create a moment of calm, balance, and indulgence.
            </p>
          </div>
        </div>
        <Link to="/bath/herbal-soak" className="herbal-bath-banner__button">
          <span>SHOP NOW</span>
        </Link>
      </div>
    </section>
  );
}
