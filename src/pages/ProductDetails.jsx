import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import products from '../data/products.json'; // Existing data
// Assume cartSlice has addToCart action
import { addToCart } from '../store/cartSlice'; // Add this slice if not present


const Stars = ({ count }) => (
  <div className="product__rating">
    {[1,2,3,4,5].map((i) => (
      <span key={i} className={i <= count ? 'ri-star-fill' : 'ri-star-line'}></span>
    ))}
  </div>
);

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const dispatch = useDispatch();

  if (!product) return <p>Product not found.</p>;

  const handleAddToCart = () => {
    dispatch(addToCart(product)); // Assumes cartSlice
  };

  return (
    <section className="section__container">
      <div className="flex flex-col items-center md:flex-row gap-8">
        <div className="w-full md:w-1/2">
          <img src={product.image} alt={product.name} className="rounded-md w-full h-auto" />
        </div>
        <div className="w-full md:w-1/2">
          <h3 className="text-2xl font-semibold mb-4">{product.name}</h3>
          <p className="text-xl text-primary mb-4">${product.price} {product.oldPrice && <s>${product.oldPrice}</s>}</p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <div className="flex flex-col space-y-2 mb-4">
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Color:</strong> {product.color}</p>
            <div className="flex gap-1 items-center">
              <strong>Rating:</strong> <Stars count={product.rating} />
            </div>
          </div>
          <button onClick={handleAddToCart} className="btn">Add to Cart</button>
        </div>
      </div>
      <Link to="/shop" className="mt-8 text-primary">Back to Shop</Link>
    </section>
  );
};

export default ProductDetails;