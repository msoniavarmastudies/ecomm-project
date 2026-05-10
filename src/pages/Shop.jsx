import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import products from '../data/products.json';

const Stars = ({ count }) => (
  <div className="product__rating">
    {[1,2,3,4,5].map((i) => (
      <span key={i} className={i <= count ? 'ri-star-fill' : 'ri-star-line'}></span>
    ))}
  </div>
);

const Shop = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [addingToCartId, setAddingToCartId] = useState(null);
  const dispatch = useDispatch();
  
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToCart = (product) => {
    setAddingToCartId(product.id);

    setTimeout(() => {
      dispatch(addToCart(product));
      setAddingToCartId(null);
    }, 1000);
  };

  return (
    <section className="section__container product__container">
      <h2 className="section__header">Shop All Products</h2>
      
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No products found matching "{searchTerm}"</p>
          <Link to="/shop" className="text-primary hover:underline mt-2 inline-block">
            Clear search
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((p) => (
            <div className="product__card" key={p.id}>
              <div className="relative group">
                <Link to={`/shop/${p.id}`}>
                  <img
                    src={p.image}
                    alt={p.name}
                    className="max-h-96 md:h-64 w-full object-cover hover:scale-105 transition-all duration-300 rounded-lg"
                  />
                </Link>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => handleAddToCart(p)}
                    disabled={addingToCartId === p.id}
                    className="disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {addingToCartId === p.id ? (
                      <i className="ri-loader-4-line bg-primary p-1.5 text-white animate-spin rounded-full"></i>
                    ) : (
                      <i className="ri-shopping-cart-2-line bg-primary p-1.5 text-white hover:bg-primary-dark rounded-full transition-colors"></i>
                    )}
                  </button>
                </div>
              </div>
              <div className="product__card__content">
                <Link to={`/shop/${p.id}`} className="hover:text-primary transition-colors">
                  <h4>{p.name}</h4>
                </Link>
                <p className="text-lg font-semibold mt-2">
                  ${p.price.toFixed(2)} {p.oldPrice && <s className="text-gray-500 text-sm">${p.oldPrice.toFixed(2)}</s>}
                </p>
                <Stars count={Math.round(p.rating)} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Shop;