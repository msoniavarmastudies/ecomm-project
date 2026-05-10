import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="section__container">
      <h2 className="section__header">Checkout</h2>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <div className="p-6 border rounded-lg bg-white">
            <h3 className="text-xl font-semibold mb-4">Shipping details</h3>
            <p className="text-gray-600">
              Review your order and continue to payment. You can confirm shipping address during payment.
            </p>
          </div>

          <div className="p-6 border rounded-lg bg-white">
            <h3 className="text-xl font-semibold mb-4">Order items</h3>
            {cartItems.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-gray-600">
                        {item.quantity} x ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="p-6 border rounded-lg bg-white">
            <h3 className="text-xl font-semibold mb-4">Order summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Calculated later</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <Link
            to="/payment"
            className={`btn block text-center ${cartItems.length === 0 ? 'opacity-50 pointer-events-none' : ''}`}
          >
            Continue to Payment
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default Checkout;