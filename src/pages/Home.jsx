import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { useState, useEffect } from 'react';
import PRODUCTS from '../data/products.json';

const Stars = ({ count }) => (
  <div className="product__rating">
    {[1,2,3,4,5].map((i) => (
      <span key={i} className={i <= count ? 'ri-star-fill' : 'ri-star-line'}></span>
    ))}
  </div>
);

const Home = () => {
  const dispatch = useDispatch();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [addingToCartId, setAddingToCartId] = useState(null);

  useEffect(() => {
    const targetDate = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0, 23, 59, 59);

    const updateTimer = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, mins, secs });
      } else {
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAddToCart = (product) => {
    setAddingToCartId(product.id);

    setTimeout(() => {
      dispatch(addToCart(product));
      setAddingToCartId(null);
    }, 1000);
  };

  return (
    <>
      {/* Hero / banner */}
      <section className="section__container header__container">
        <div className="header__content z-30">
          <h4>UP TO 20% DISCOUNT ON</h4>
          <h1>Girl's Fashion</h1>
          <p>
            Discover the latest trends and express your unique style with our
            Women's Fashion website. Explore a curated collection of clothing,
            accessories, and footwear that caters to every taste and occasion.
          </p>
          <Link to="/shop" className="btn">EXPLORE NOW</Link>
        </div>
        <div className="header__image">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=900" alt="header" />
        </div>
      </section>

      {/* Categories */}
      <section className="section__container">
        <h2 className="section__header">Shop by Category</h2>
        <p className="section__subheader mb-12">
          Explore our curated collections and find the perfect items for every occasion.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { img: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=400', title: 'Accessories', link: '/shop' },
            { img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=400', title: 'Dress Collection', link: '/shop' },
            { img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400', title: 'Jewellery', link: '/shop' },
            { img: 'https://images.unsplash.com/photo-1631214500115-598fc2cb8d2d?q=80&w=400', title: 'Cosmetics', link: '/shop' },
          ].map((cat) => (
            <Link
              key={cat.title}
              to={cat.link}
              className="categories__card group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={cat.img}
                alt={cat.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300" style={{ maxWidth: '200px' }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <h4 className="text-white text-xl font-semibold">{cat.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trends */}
      <section className="section__container">
        <h2 className="section__header">Latest Trends</h2>
        <p className="section__subheader mb-12">
          Stay ahead of the curve with our latest fashion trends for women.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { img: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=600', title: "Women's Shirts" },
            { img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600', title: "Women's Dresses" },
            { img: 'https://images.unsplash.com/photo-1485518882345-15568b007407?q=80&w=600', title: "Women's Casuals" },
          ].map((c) => (
            <div className="hero__card group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300" key={c.title}>
              <img src={c.img} alt={c.title} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="hero__content absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 text-white">
                <p className="text-sm opacity-80">2023 Trend</p>
                <h4 className="text-xl font-semibold mb-2">{c.title}</h4>
                <Link to="/shop" className="inline-block bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors">
                  Discover More +
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending products */}
      <section className="section__container product__container">
        <h2 className="section__header">Trending Products</h2>
        <p className="section__subheader mb-12">
          Discover the Hottest Picks: Elevate Your Style with Our Curated Collection of Trending Women's Fashion Products.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((p) => (
            <div className="product__card" key={p.id}>
              <div className="relative">
                <Link to={`/shop/${p.id}`}>
                  <img
                    src={p.image}
                    alt={p.name}
                    className="max-h-96 md:h-64 w-full object-cover hover:scale-105 transition-all duration-300"
                  />
                </Link>
                <div className="hover:block absolute top-3 right-3">
                  <button
                    onClick={() => handleAddToCart(p)}
                    disabled={addingToCartId === p.id}
                    className="disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {addingToCartId === p.id ? (
                      <i className="ri-loader-4-line bg-primary p-1.5 text-white animate-spin"></i>
                    ) : (
                      <i className="ri-shopping-cart-2-line bg-primary p-1.5 text-white hover:bg-primary-dark"></i>
                    )}
                  </button>
                </div>
              </div>
              <div className="product__card__content">
                <h4>{p.name}</h4>
                <p>${p.price.toFixed(2)} {p.oldPrice && <s>${p.oldPrice.toFixed(2)}</s>}</p>
                <Stars count={p.rating} />
              </div>
            </div>
          ))}
        </div>
        <div className="product__btn"><Link to="/shop" className="btn">Load More</Link></div>
      </section>

      {/* Deals */}
      <section className="section__container deals__container">
        <div className="deals__image">
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900" alt="deals" />
        </div>
        <div className="deals__content">
          <h5>Get Up To 20% Discount</h5>
          <h4>Deals Of This Month</h4>
          <p>
            Our Women's Fashion Deals of the Month are here to make your style dreams a reality without breaking the bank.
            Discover a curated collection of exquisite clothing, accessories, and footwear.
          </p>
          <div className="deals__countdown flex-wrap">
            {[
              [timeLeft.days.toString().padStart(2, '0'), 'Days'],
              [timeLeft.hours.toString().padStart(2, '0'), 'Hours'],
              [timeLeft.mins.toString().padStart(2, '0'), 'Mins'],
              [timeLeft.secs.toString().padStart(2, '0'), 'Secs']
            ].map(([n, l]) => (
              <div className="deals__countdown__card" key={l}>
                <h4>{n}</h4>
                <p>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section__container banner__container">
        <div className="banner__card">
          <span><i className="ri-truck-line"></i></span>
          <h4>Free Delivery</h4>
          <p>Offers convenience and the ability to shop from anywhere, anytime.</p>
        </div>
        <div className="banner__card">
          <span><i className="ri-money-dollar-circle-line"></i></span>
          <h4>100% Money Back Guaranty</h4>
          <p>E-commerce have a review system where customers can share feedback.</p>
        </div>
        <div className="banner__card">
          <span><i className="ri-user-voice-fill"></i></span>
          <h4>Strong Support</h4>
          <p>Offer customer support services to assist customers with queries and issues.</p>
        </div>
      </section>

      {/* Blog */}
      <section className="section__container blog__container">
        <h2 className="section__header">Latest From Blog</h2>
        <p className="section__subheader">
          Elevate your wardrobe with our freshest style tips, trends, and inspiration on our blog.
        </p>
        <div className="md:p-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[
            { img:'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900', tag:'Timeless Elegance', title:'Mastering the Art of Capsule Wardrobes', date:'12th August 2022' },
            { img:'https://images.unsplash.com/photo-1700159017572-de76bb0c5719?q=80&w=900', tag:'Summer Breeze', title:'Unveiling the Hottest Beachwear Trends', date:'18th January 2023' },
            { img:'https://plus.unsplash.com/premium_photo-1682142715511-27bfbfdc044f?q=80&w=900', tag:'Power Dressing', title:"Navigating the World of Women's Tailoring", date:'5th January 2025' },
            { img:'https://plus.unsplash.com/premium_photo-1713720663924-4e3fe8f20f79?q=80&w=900', tag:'New York Times', title:"The World's Best Fashion Fair 2025", date:'25th May 2025' },
          ].map((b) => (
            <div className="blog__card cursor-pointer hover:scale-105 transition-all duration-200" key={b.title}>
              <img src={b.img} alt={b.title} />
              <div className="blog__card__content">
                <h6>{b.tag}</h6>
                <h4>{b.title}</h4>
                <p>{b.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;