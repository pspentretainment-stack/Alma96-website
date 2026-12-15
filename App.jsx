import { useMemo, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight,
  Heart, Menu, Search, ShoppingBag, X
} from 'lucide-react';

const products = [
  {
    id: 1, name: 'Vestido Siena', category: 'Mulher', tag: 'NOVO',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Look feminino elegante em tons neutros'
  },
  {
    id: 2, name: 'Conjunto Nala', category: 'Conjuntos', tag: 'EM DESTAQUE',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Conjunto de moda contemporânea'
  },
  {
    id: 3, name: 'Camisa Amara', category: 'Mulher', tag: '',
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Camisa minimalista em ambiente de estúdio'
  },
  {
    id: 4, name: 'Essencial 96', category: 'Homem', tag: 'NOVO',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Editorial de moda urbana'
  }
];

const collections = [
  {
    title: 'Mulher', subtitle: 'Peças que falam por ti',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85'
  },
  {
    title: 'Homem', subtitle: 'Estilo em cada detalhe',
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1200&q=85'
  },
  {
    title: 'Acessórios', subtitle: 'O toque final',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85'
  }
];

const reviews = [
  { quote: 'Adorei a experiência. A peça chegou e era exatamente o que esperava.', name: 'Cliente ALMA 96' },
  { quote: 'Uma seleção diferente, elegante e com muita personalidade.', name: 'Cliente ALMA 96' },
  { quote: 'O atendimento foi excelente. Vou acompanhar as próximas coleções.', name: 'Cliente ALMA 96' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [saved, setSaved] = useState([]);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [reviewIndex, setReviewIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
      const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const changeQuantity = (id, amount) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  };

  const submitNewsletter = (event) => {
    event.preventDefault();
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setNewsletterMessage('Introduz um endereço de e-mail válido.');
      return;
    }
    setNewsletterMessage('Obrigado! O teu e-mail ficou registado nesta demonstração.');
    setEmail('');
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <div className="announcement-bar">
        <span>ALMA 96 — Uma nova forma de expressar o teu estilo</span>
        <span className="announcement-right">ENVIO PARA TODO O CABO VERDE <span className="gold-dot">✦</span></span>
      </div>

      <header className="site-header">
        <button className="icon-button mobile-menu-button" aria-label="Abrir menu" onClick={() => setMenuOpen(true)}><Menu size={21} /></button>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <button onClick={() => scrollTo('inicio')}>Início</button>
          <button onClick={() => scrollTo('colecoes')}>Coleções</button>
          <button onClick={() => scrollTo('novidades')}>Novidades</button>
        </nav>
        <a className="brand-logo" href="#inicio" aria-label="ALMA 96 — início">
          <img src="/Logótipo Dourado Alma 96.png" alt="ALMA 96" />
        </a>
        <div className="header-actions">
          <button className="icon-button" aria-label="Pesquisar" onClick={() => setSearchOpen(true)}><Search size={20} strokeWidth={1.6} /></button>
          <button className="icon-button bag-button" aria-label={`Saco de compras, ${cartCount} artigos`} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={20} strokeWidth={1.6} /><span className="bag-count">{cartCount}</span>
          </button>
        </div>
      </header>

      {menuOpen && <div className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)}>
        <aside className="mobile-menu" onClick={(event) => event.stopPropagation()}>
          <div className="drawer-heading"><span>MENU</span><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X /></button></div>
          <button onClick={() => scrollTo('inicio')}>Início</button>
          <button onClick={() => scrollTo('colecoes')}>Coleções</button>
          <button onClick={() => scrollTo('novidades')}>Novidades</button>
          <button onClick={() => scrollTo('sobre')}>A nossa história</button>
          <button onClick={() => scrollTo('contactos')}>Contactos</button>
        </aside>
      </div>}

      <main>
        <section className="hero" id="inicio">
          <img className="hero-image" src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=2200&q=90" alt="Editorial de moda contemporânea" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light-eyebrow">A TUA ESSÊNCIA. O TEU ESTILO.</p>
            <h1>Veste aquilo<br /><em>que te define.</em></h1>
            <p className="hero-copy">Peças escolhidas para acompanhar a tua individualidade, todos os dias.</p>
            <button className="button button-light" onClick={() => scrollTo('colecoes')}>DESCOBRIR COLEÇÃO <ArrowUpRight size={16} /></button>
          </div>
          <div className="hero-bottom"><span>01 — 03</span><span>ALMA 96 / CABO VERDE</span><span className="hero-scroll">SCROLL <ArrowDown size={14} /></span></div>
        </section>

        <section className="intro-strip">
          <p>MAIS DO QUE MODA, UMA FORMA DE SER.</p>
          <span className="intro-star">✳</span>
          <p>ESCOLHE. COMBINA. EXPRESSA-TE.</p>
        </section>

        <section className="section collections-section" id="colecoes">
          <div className="section-heading">
            <div><p className="eyebrow">ENCONTRA O TEU LOOK</p><h2>Compra por <em>coleção</em></h2></div>
            <p className="section-note">Descobre peças para diferentes momentos e maneiras de ser.</p>
          </div>
          <div className="collection-grid">
            {collections.map((collection, index) => (
              <button className={`collection-card collection-card-${index + 1}`} key={collection.title} onClick={() => { setActiveCategory(collection.title === 'Acessórios' ? 'Todos' : collection.title); scrollTo('novidades'); }}>
                <img src={collection.image} alt={collection.title} />
                <span className="collection-overlay" />
                <span className="collection-copy"><small>{collection.subtitle}</small><strong>{collection.title}</strong><span className="collection-link">EXPLORAR <ArrowUpRight size={15} /></span></span>
              </button>
            ))}
          </div>
        </section>

        <section className="promo-band">
          <div className="promo-mark">96</div>
          <div className="promo-copy"><p className="eyebrow">A NOVA ESTAÇÃO COMEÇA AQUI</p><h2>O teu próximo<br /><em>look favorito.</em></h2></div>
          <button className="button button-outline" onClick={() => scrollTo('novidades')}>VER NOVIDADES <ArrowUpRight size={16} /></button>
        </section>

        <section className="section products-section" id="novidades">
          <div className="section-heading product-heading">
            <div><p className="eyebrow">SELEÇÃO ALMA 96</p><h2>Peças em <em>destaque</em></h2></div>
            <div className="product-filters" aria-label="Filtrar produtos">
              {['Todos', 'Mulher', 'Homem', 'Conjuntos'].map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>)}
            </div>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap"><img src={product.image} alt={product.imageAlt} />
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                  <button className={`save-button ${saved.includes(product.id) ? 'is-saved' : ''}`} aria-label="Guardar favorito" onClick={() => setSaved((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])}><Heart size={18} fill={saved.includes(product.id) ? 'currentColor' : 'none'} /></button>
                  <button className="quick-add" onClick={() => addToCart(product)}>ADICIONAR AO SACO <ArrowUpRight size={14} /></button>
                </div>
                <div className="product-meta"><div><h3>{product.name}</h3><p>{product.category}</p></div><span className="product-price">Preço a definir</span></div>
              </article>
            ))}
            {filteredProducts.length === 0 && <p className="empty-products">Não encontrámos produtos nesta pesquisa.</p>}
          </div>
          <p className="catalogue-note">Os produtos e preços apresentados são conteúdos demonstrativos. Serão substituídos pelo catálogo real da ALMA 96.</p>
          <div className="center-action"><button className="text-link" onClick={() => { setActiveCategory('Todos'); setQuery(''); }}>VER TODA A SELEÇÃO <ArrowRight size={16} /></button></div>
        </section>

        <section className="story-section" id="sobre">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1300&q=90" alt="Retrato editorial de moda" /><span className="story-image-caption">ALMA 96 — IDENTIDADE EM CADA DETALHE</span></div>
          <div className="story-content"><p className="eyebrow">A NOSSA ESSÊNCIA</p><h2>O estilo muda.<br /><em>A tua essência fica.</em></h2><p>A ALMA 96 nasce da vontade de celebrar a individualidade através da moda. Acreditamos que cada peça pode contar uma história e que o melhor estilo é aquele que te representa.</p><p>Uma seleção cuidada, uma identidade própria e espaço para seres sempre tu.</p><button className="text-link" onClick={() => scrollTo('contactos')}>CONHECE A ALMA 96 <ArrowUpRight size={16} /></button><span className="story-flower">✳</span></div>
        </section>

        <section className="section reviews-section">
          <div className="reviews-top"><p className="eyebrow">PALAVRAS QUE NOS INSPIRAM</p><span>✳</span></div>
          <h2>O que dizem<br /><em>sobre nós.</em></h2>
          <div className="review-quote">“{reviews[reviewIndex].quote}”</div>
          <p className="review-name">— {reviews[reviewIndex].name}</p>
          <div className="review-controls"><button className="round-arrow" aria-label="Opinião anterior" onClick={() => setReviewIndex((reviewIndex + reviews.length - 1) % reviews.length)}><ArrowLeft size={17} /></button><span>0{reviewIndex + 1} <i>/ 0{reviews.length}</i></span><button className="round-arrow" aria-label="Próxima opinião" onClick={() => setReviewIndex((reviewIndex + 1) % reviews.length)}><ArrowRight size={17} /></button></div>
          <p className="review-disclaimer">Testemunhos demonstrativos — serão substituídos por avaliações reais de clientes.</p>
        </section>

        <section className="newsletter-section" id="contactos">
          <div><p className="eyebrow">FICA POR DENTRO</p><h2>Novidades com<br /><em>alma.</em></h2><p>Subscreve a nossa newsletter e acompanha as novas coleções da ALMA 96.</p></div>
          <form className="newsletter-form" onSubmit={submitNewsletter}>
            <label htmlFor="newsletter-email">O TEU E-MAIL</label>
            <div className="newsletter-input-row"><input id="newsletter-email" type="email" placeholder="nome@email.com" value={email} onChange={(event) => setEmail(event.target.value)} /><button type="submit" aria-label="Subscrever"><ArrowRight size={19} /></button></div>
            <small>Ao subscrever, concordas em receber novidades da ALMA 96.</small>
            {newsletterMessage && <p className="newsletter-message">{newsletterMessage}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand"><img src="/Logótipo Dourado Alma 96.png" alt="ALMA 96" /><p>Moda com identidade.<br />Feita para expressar quem és.</p></div>
          <div className="footer-column"><strong>EXPLORAR</strong><button onClick={() => scrollTo('inicio')}>Início</button><button onClick={() => scrollTo('colecoes')}>Coleções</button><button onClick={() => scrollTo('novidades')}>Novidades</button></div>
          <div className="footer-column"><strong>AJUDA</strong><a href="mailto:ola@alma96.com">Contactos</a><a href="#contactos">Envios e entregas</a><a href="#contactos">Trocas e devoluções</a></div>
          <div className="footer-column"><strong>SEGUE A ALMA 96</strong><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={13} /></a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 ALMA 96. TODOS OS DIREITOS RESERVADOS.</span><span>FEITO COM IDENTIDADE <b>✳</b></span><span>CABO VERDE</span></div>
      </footer>

      {searchOpen && <div className="modal-backdrop" onClick={() => setSearchOpen(false)}><div className="search-panel" onClick={(event) => event.stopPropagation()}><div className="drawer-heading"><span>PESQUISAR NA LOJA</span><button className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Fechar pesquisa"><X /></button></div><form className="search-input" onSubmit={(event) => { event.preventDefault(); setSearchOpen(false); scrollTo('novidades'); }}><Search size={19} /><input autoFocus placeholder="O que procuras?" value={query} onChange={(event) => setQuery(event.target.value)} /><button type="button" onClick={() => setQuery('')} aria-label="Limpar pesquisa"><X size={17} /></button><button type="submit" className="search-submit">PESQUISAR</button></form><p className="search-hint">Escreve o nome de uma peça para filtrar a seleção.</p></div></div>}

      {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-heading"><span>O TEU SACO ({cartCount})</span><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Fechar saco"><X /></button></div>{cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={33} strokeWidth={1.2} /><h3>O teu saco está vazio.</h3><p>Descobre as peças da seleção ALMA 96.</p><button className="button button-dark" onClick={() => { setCartOpen(false); scrollTo('novidades'); }}>CONTINUAR A COMPRAR</button></div> : <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt={item.imageAlt} /><div className="cart-item-info"><strong>{item.name}</strong><span>Preço a definir</span><div className="quantity-control"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Diminuir quantidade">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label="Aumentar quantidade">+</button></div></div></div>)}</div><div className="cart-footer"><p>Os preços e o checkout serão ativados quando o catálogo e os pagamentos estiverem configurados.</p><button className="button button-dark" onClick={() => setCartOpen(false)}>CONTINUAR A EXPLORAR</button></div></>}</aside></div>}
    </div>
  );
}

export default App;
