import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../store/cartSlice';

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    if (!cartItems.length) return;

    setIsProcessing(true);

    const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const orderDate = new Date().toLocaleString();
    const orderDetails = {
      orderId,
      orderDate,
      paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment',
      cartItems: JSON.parse(JSON.stringify(cartItems)), // Deep copy
      subtotal,
      total: subtotal,
    };

    dispatch(clearCart());
    
    // Navigate with state
    setTimeout(() => {
      navigate('/order-summary', { state: orderDetails, replace: true });
    }, 500);
  };

  return (
    <section className="section__container">
      <h2 className="section__header">Payment</h2>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <div className="p-6 border rounded-lg bg-white">
            <h3 className="text-xl font-semibold mb-4">Select payment method</h3>
            <label className="flex items-center gap-3 mb-4">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
                className="accent-primary"
              />
              <span>Cash on Delivery (COD)</span>
            </label>

            <label className="flex items-center gap-3 mb-4">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
                className="accent-primary"
              />
              <span>Credit / Debit Card</span>
            </label>

            {paymentMethod === 'cod' ? (
              <div className="p-4 border rounded-lg bg-slate-50">
                <p className="font-medium">Cash on Delivery selected.</p>
                <p className="text-sm text-gray-600">
                  Pay when your order arrives. No online payment required.
                </p>
              </div>
            ) : (
              <div className="p-4 border rounded-lg bg-slate-50">
                <p className="font-medium">Card payment selected.</p>
                <p className="text-sm text-gray-600">
                  This is a demo checkout. Card processing is not implemented.
                </p>
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="p-6 border rounded-lg bg-white">
            <h3 className="text-xl font-semibold mb-4">Order summary</h3>
            {cartItems.map((item) => (
              <div key={item.id} className="mb-4">
                <div className="flex justify-between text-sm">
                  <span>{item.name} x {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            ))}
            <div className="border-t pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            className="btn w-full"
            disabled={!cartItems.length || isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Place Order'}
          </button>
        </aside>
      </div>
    </section>
  );
};

export default Payment;