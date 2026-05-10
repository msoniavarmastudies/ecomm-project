import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { useState } from 'react';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [addingToCartId, setAddingToCartId] = useState(null);
  const [removingId, setRemovingId] = useState(null);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;

  const handleRemoveFromCart = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      dispatch(removeFromCart(id));
      setRemovingId(null);
    }, 500);
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  const handleIncrement = (item) => {
    if (addingToCartId === item.id) return;
    setAddingToCartId(item.id);
    setTimeout(() => {
      handleUpdateQuantity(item.id, item.quantity + 1);
      setAddingToCartId(null);
    }, 500);
  };

  const handleDecrement = (item) => {
    if (addingToCartId === item.id) return;
    setAddingToCartId(item.id);
    setTimeout(() => {
      handleUpdateQuantity(item.id, item.quantity - 1);
      setAddingToCartId(null);
    }, 500);
  };

  return (
    <section className="section__container">
      <h2 className="section__header">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <div className="mb-6">
            <i className="ri-shopping-cart-line text-6xl text-gray-300"></i>
          </div>
          <p className="text-gray-600 text-lg mb-4">Your cart is empty</p>
          <p className="text-gray-500 mb-6">Add some items to get started</p>
          <Link to="/shop" className="btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 border rounded-lg bg-white flex gap-4 transition-opacity duration-300 ${
                    removingId === item.id ? 'opacity-50' : 'opacity-100'
                  }`}
                >
                  <Link to={`/shop/${item.id}`} className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded hover:scale-105 transition-transform duration-200"
                    />
                  </Link>
                  <div className="flex-1">
                    <Link
                      to={`/shop/${item.id}`}
                      className="font-semibold hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                    <p className="text-gray-600 text-sm mt-1">${item.price.toFixed(2)} each</p>
                    {item.description && (
                      <p className="text-gray-500 text-xs mt-1">{item.description}</p>
                    )}
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => handleDecrement(item)}
                        disabled={addingToCartId === item.id || item.quantity === 1}
                        className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        {addingToCartId === item.id ? (
                          <i className="ri-loader-4-line animate-spin text-sm"></i>
                        ) : (
                          '-'
                        )}
                      </button>
                      <span className="px-4 py-1 border rounded bg-gray-50 font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleIncrement(item)}
                        disabled={addingToCartId === item.id}
                        className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        {addingToCartId === item.id ? (
                          <i className="ri-loader-4-line animate-spin text-sm"></i>
                        ) : (
                          '+'
                        )}
                      </button>
                      <span className="text-sm text-gray-500 ml-2">
                        {item.quantity > 1 && `${item.quantity} × $${item.price.toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex flex-col justify-between">
                    <div>
                      <p className="font-semibold text-lg">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {item.quantity} {item.quantity === 1 ? 'item' : 'items'}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemoveFromCart(item.id)}
                      disabled={removingId === item.id}
                      className="text-red-600 text-sm hover:text-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      {removingId === item.id ? (
                        <span className="flex items-center gap-1">
                          <i className="ri-loader-4-line animate-spin text-xs"></i>
                          Removing...
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <i className="ri-delete-bin-line"></i>
                          Remove
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="p-6 border rounded-lg bg-white shadow-sm sticky top-24">
              <h3 className="text-xl font-semibold mb-6">Order Summary</h3>
              
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                {subtotal > 0 && subtotal < 100 && (
                  <p className="text-xs text-gray-500 pt-3 border-t mt-3">
                    Free shipping on orders over $100
                  </p>
                )}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-3 flex flex-col">
                <Link
                  to="/checkout"
                  className="btn w-full block text-center py-3 rounded-lg"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to="/shop"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-700">
                <span className="font-semibold">💡 Tip:</span> Free shipping on orders over $100!
              </p>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Cart;