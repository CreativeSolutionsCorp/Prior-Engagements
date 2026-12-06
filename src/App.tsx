import { useState } from 'react'
import { brand } from './data/brand'
import { catalogProducts, type CatalogProduct } from './data/catalog'
import './styles/site.css'

const categories = ['All pieces', 'Outerwear', 'Tops', 'Bottoms', 'Accessories']

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      aria-label="Prior Engagements home"
      className={`wordmark${inverse ? ' wordmark--inverse' : ''}`}
      href="#top"
    >
      <span className="wordmark__monogram">PE</span>
      <span className="wordmark__name">
        PRIOR
        <br />
        ENGAGEMENTS
      </span>
    </a>
  )
}

function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <article className="product-card">
      <a
        aria-label={`Call to inquire about ${product.name}`}
        className="product-card__image-link"
        href={brand.phoneHref}
      >
        <div className="product-card__image">
          <img
            alt={product.imageAlt}
            className="product-card__photo"
            loading="lazy"
            src={product.image}
          />
          {product.featured && (
            <span className="product-card__badge">SIGNATURE</span>
          )}
          <span className="product-card__inquire">
            Inquire <ArrowIcon diagonal />
          </span>
        </div>
      </a>
      <div className="product-card__details">
        <div>
          <span className="eyebrow">{product.category}</span>
          <h3>{product.name}</h3>
        </div>
        <span className="product-card__number">{product.number}</span>
      </div>
      <p className="product-card__description">{product.description}</p>
    </article>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All pieces')
  const [menuOpen, setMenuOpen] = useState(false)
  const visibleProducts = catalogProducts.filter(
    (product) =>
      activeCategory === 'All pieces' || product.category === activeCategory,
  )

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <div className="announcement">
        <span>Independent by nature. Los Angeles by design.</span>
        <a href={brand.phoneHref}>
          Speak with Lang <ArrowIcon diagonal />
        </a>
      </div>
      <header className="site-header" id="top">
        <div className="site-header__inner">
          <Wordmark />
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            <span />
            <span />
          </button>
          <nav
            aria-label="Main navigation"
            className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
          >
            <a href="#collection" onClick={closeMenu}>
              The collection
            </a>
            <a href="#story" onClick={closeMenu}>
              Our point of view
            </a>
            <a className="site-nav__contact" href="#contact" onClick={closeMenu}>
              Get in touch <ArrowIcon diagonal />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">
              A different kind of uniform <span>—</span> Made to move
            </p>
            <h1 id="hero-title">
              WHERE LUXURY
              <br />
              <span>MEETS THE</span>
              <br />
              STREETS<span className="hero__period">.</span>
            </h1>
            <div className="hero__bottom">
              <p>
                Refined essentials. Unmistakable presence.
                <br />
                Made for the ones who move differently.
              </p>
              <a className="text-link" href="#collection">
                Explore the collection <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="hero__visual">
            <img
              alt="Four friends wearing layered streetwear on a city sidewalk"
              className="hero__image"
              src="/images/street-collective.png"
            />
            <div className="hero__visual-stamp">
              <span>PE</span>
              <span>INDEPENDENT / STREET LUXURY</span>
            </div>
            <p className="hero__caption">01 / Street style, in motion</p>
            <span className="hero__side-note">CITY / AFTER DARK</span>
          </div>
          <span aria-hidden="true" className="hero__index">
            01 — 04
          </span>
        </section>

        <section aria-label="Brand values" className="manifesto-strip">
          <span>Form with intention</span>
          <span aria-hidden="true">✳</span>
          <span>Made to be remembered</span>
          <span aria-hidden="true">✳</span>
          <span>Never just passing through</span>
        </section>

        <section aria-labelledby="lookbook-title" className="lookbook section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">In the city / In real life</p>
              <h2 id="lookbook-title">
                Style, as it
                <br />
                <em>lives on the street.</em>
              </h2>
            </div>
            <p className="section-heading__aside">
              The best inspiration is already out there.
              <br />
              A few looks with a point of view.
            </p>
          </div>
          <div className="lookbook-grid">
            <figure className="lookbook-card">
              <div className="lookbook-card__image">
                <img
                  alt="Four friends wearing layered streetwear on a city sidewalk"
                  loading="lazy"
                  src="/images/street-collective.png"
                />
              </div>
              <figcaption>
                <span className="eyebrow">Together in motion</span>
                <span className="lookbook-card__index">01</span>
              </figcaption>
            </figure>
            <figure className="lookbook-card">
              <div className="lookbook-card__image">
                <img
                  alt="Woman in a red puffer jacket seated on city steps"
                  loading="lazy"
                  src="/images/red-puffer-look.png"
                />
              </div>
              <figcaption>
                <span className="eyebrow">A bold kind of comfort</span>
                <span className="lookbook-card__index">02</span>
              </figcaption>
            </figure>
            <figure className="lookbook-card">
              <div className="lookbook-card__image">
                <img
                  alt="Woman in a graphic tee and pleated skirt standing outdoors"
                  loading="lazy"
                  src="/images/graphic-tee-look.jpeg"
                />
              </div>
              <figcaption>
                <span className="eyebrow">Everyday, reimagined</span>
                <span className="lookbook-card__index">03</span>
              </figcaption>
            </figure>
            <figure className="lookbook-card">
              <div className="lookbook-card__image">
                <img
                  alt="Black graphic T-shirt with a multicolor stripe on a light background"
                  loading="lazy"
                  src="/images/graphic-logo-tee.webp"
                />
              </div>
              <figcaption>
                <span className="eyebrow">A graphic point of view</span>
                <span className="lookbook-card__index">04</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="collection-title" className="collection section" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / The collection</p>
              <h2 id="collection-title">Considered pieces.<br /><em>Uncompromising energy.</em></h2>
            </div>
            <p className="section-heading__aside">
              A tight edit of everyday icons and
              <br />
              statement pieces. Nothing ordinary.
            </p>
          </div>
          <div aria-label="Filter products by category" className="category-bar">
            <div className="category-list" role="group">
              {categories.map((category) => (
                <button
                  aria-pressed={activeCategory === category}
                  className={`category-button${activeCategory === category ? ' category-button--active' : ''}`}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  type="button"
                >
                  {category}
                  {category === 'All pieces' && (
                    <span>{catalogProducts.length.toString().padStart(2, '0')}</span>
                  )}
                </button>
              ))}
            </div>
            <span className="category-count">
              {visibleProducts.length.toString().padStart(2, '0')} pieces
            </span>
          </div>
          <div aria-live="polite" className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <p className="collection-note">
            Style references only; collection details are illustrative. Contact
            Lang for current selection.
          </p>
        </section>

        <section aria-labelledby="story-title" className="story section" id="story">
          <figure className="story__graphic">
            <img
              alt="Woman in a red puffer jacket seated on city steps"
              loading="lazy"
              src="/images/red-puffer-look.png"
            />
            <figcaption className="story__graphic-index">PE / 001</figcaption>
          </figure>
          <div className="story__copy">
            <p className="eyebrow">02 / Our point of view</p>
            <h2 id="story-title">
              The best things
              <br />
              don&apos;t ask
              <br />
              <em>for permission.</em>
            </h2>
            <p className="story__body">
              PRIOR ENGAGEMENTS is built on contrast: sharp tailoring and
              street-level instinct, quiet detail and undeniable presence.
              Pieces with a point of view, designed to feel like they&apos;ve
              always been yours.
            </p>
            <p className="story__signature">The city is the muse. You are the message.</p>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact" id="contact">
          <div className="contact__topline">
            <span>03 / Direct line</span>
            <span>Personal inquiries, always.</span>
          </div>
          <div className="contact__content">
            <p className="eyebrow">A piece caught your eye?</p>
            <h2 id="contact-title">Let&apos;s talk.</h2>
            <p>For current availability, details, and everything in between.</p>
            <a className="contact__button" href={brand.phoneHref}>
              Call Lang <ArrowIcon diagonal />
            </a>
            <a className="contact__phone" href={brand.phoneHref}>
              {brand.phoneDisplay}
            </a>
          </div>
          <div className="contact__seal" aria-hidden="true">
            <span>PE</span>
            <span>LOS ANGELES</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Wordmark inverse />
        <p>{brand.tagline}</p>
        <a href={brand.phoneHref}>{brand.phoneDisplay}</a>
        <span>© {new Date().getFullYear()} PRIOR ENGAGEMENTS</span>
      </footer>
    </>
  )
}

export default App
