import { useEffect, useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bag: <><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5a5.5 5.5 0 0 0 1-8.9Z"/>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const categories = [
  ['New Arrivals', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=700&q=85'],
  ['Skincare', 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85'],
  ['Makeup', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85'],
  ['Fragrance', 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=85'],
  ['Haircare', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=85'],
  ['Body Care', 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=700&q=85'],
]

const products = [
  ['Anua Heartleaf Cleanser', 'Gentle Foaming Cleanser', 'KSh 2,450', 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=85'],
  ['Glow Recipe Dew Drops', 'Niacinamide Brightening Serum', 'KSh 3,900', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=85'],
  ['Rhode Peptide Lip Tint', 'Hydrating Lip Treatment', 'KSh 2,800', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=85'],
  ['Beauty of Joseon SPF', 'Radiance Sun Protection', 'KSh 2,650', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.title = 'Beauty Square Ke — Beauty, Curated'
  }, [])

  return (
    <div className="site-shell">
      <div className="announcement">Free delivery in Nairobi on orders over KSh 20,000 <span>·</span> Same-day delivery available</div>

      <header className="header">
        <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu"><Icon name="menu" size={23}/></button>
        <a className="brand" href="#" aria-label="Beauty Square home">
          <span className="brand-mark">BS</span>
          <span className="brand-name">Beauty Square</span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#shop">New in</a><a href="#shop">Skincare</a><a href="#shop">Makeup</a><a href="#shop">Fragrance</a><a href="#shop">Brands</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search"><Icon name="search"/></button>
          <button className="icon-button hide-mobile" aria-label="Account"><Icon name="user"/></button>
          <button className="icon-button bag-button" aria-label="Shopping bag"><Icon name="bag"/><span>0</span></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <img className="hero-image" src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=2000&q=90" alt="Curated skincare collection"/>
          <div className="hero-wash"></div>
          <div className="hero-content">
            <p className="eyebrow">The Glow Edit · 2026</p>
            <h1>Beauty,<br/><em>beautifully curated.</em></h1>
            <p className="hero-copy">Discover high-performance skincare and makeup, thoughtfully selected for every kind of glow.</p>
            <a className="primary-button" href="#shop">Shop the edit <Icon name="arrow" size={18}/></a>
          </div>
        </section>

        <section className="category-section" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">Explore by category</p><h2>Find your favourites</h2></div>
            <a href="#">View all <Icon name="arrow" size={17}/></a>
          </div>
          <div className="category-grid">
            {categories.map(([name, image]) => (
              <a className="category-card" href="#" key={name}><img src={image} alt=""/><div><h3>{name}</h3><span>Shop now</span></div></a>
            ))}
          </div>
        </section>

        <section className="products-section">
          <div className="section-heading">
            <div><p className="eyebrow">Most loved</p><h2>Beauty bestsellers</h2></div>
            <a href="#">Shop all <Icon name="arrow" size={17}/></a>
          </div>
          <div className="product-grid">
            {products.map(([name, detail, price, image], index) => (
              <article className="product-card" key={name}>
                <div className="product-image"><img src={image} alt={name}/><span className="tag">{index === 0 ? 'Best seller' : 'New'}</span><button aria-label={`Add ${name} to wishlist`}><Icon name="heart" size={18}/></button></div>
                <p className="product-detail">{detail}</p><h3>{name}</h3><p className="price">{price}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="editorial">
          <div className="editorial-image"><img src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1400&q=90" alt="Luxury skincare bottles"/></div>
          <div className="editorial-copy">
            <p className="eyebrow">The routine reset</p><h2>Good skin starts<br/>with a <em>great ritual.</em></h2>
            <p>Meet effective formulas, sensorial textures and everyday essentials chosen to make looking after yourself feel effortless.</p>
            <a className="text-link" href="#">Discover skincare <Icon name="arrow" size={18}/></a>
          </div>
        </section>

        <section className="newsletter">
          <p className="eyebrow">Join the square</p><h2>Beauty news, straight to your inbox.</h2>
          <form onSubmit={(event) => event.preventEvent()}><input type="email" placeholder="Email address" aria-label="Email address"/><button type="submit" aria-label="Subscribe"><Icon name="arrow"/></button></form>
        </section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">BS</span><span className="brand-name">Beauty Square</span></a><p>Curated beauty for every kind of glow.</p><div><a href="#">Instagram</a><a href="#">TikTok</a><a href="#">Contact</a></div></footer>
    </div>
  )
}

export default App
