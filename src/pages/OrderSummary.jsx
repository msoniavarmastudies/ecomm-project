import { useLocation, Link } from 'react-router-dom';

const OrderSummary = () => {
  const location = useLocation();
  const {
    orderId,
    orderDate,
    paymentMethod,
    cartItems = [],
    subtotal = 0,
    total = 0,
  } = location.state || {};
  console.log("Order Summary");

  if (!orderId) {
    return (
      <section className="section__container">
        <h2 className="section__header">Order not found</h2>
        <p className="text-gray-600">No order details were available. Please return to the shop.</p>
        <Link to="/shop" className="btn mt-4 inline-block">Go Shopping</Link>
      </section>
    );
  }

  return (
    <section className="section__container">
      <h2 className="section__header">Order Summary</h2>
      <div className="space-y-6">
        <div className="p-6 border rounded-lg bg-white">
          <p className="text-sm text-gray-500">Order ID <strong>{orderId}</strong></p>
          <p className="text-sm text-gray-500">Order date <strong>{orderDate}</strong></p>
          <p className="text-sm text-gray-500">Payment method <strong>{paymentMethod}</strong></p>
        </div>

        <div className="p-6 border rounded-lg bg-white">
          <h3 className="text-xl font-semibold mb-4">Items</h3>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-600">
                    {item.quantity} x ${item.price.toFixed(2)}
                  </p>
                </div>
                <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border rounded-lg bg-white">
          <h3 className="text-xl font-semibold mb-4">Order totals</h3>
          <div className="space-y-2 text-sm">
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
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link to="/shop" className="btn">Continue Shopping</Link>
        </div>
      </div>
    </section>
  );
};

export default OrderSummary;