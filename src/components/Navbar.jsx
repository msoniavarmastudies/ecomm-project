import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';


const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items);
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    setDropdownOpen(false);
    setTimeout(() => {
        navigate('/login', { replace: true });
      }, 1000);
  };

  return (
    <header className="fixed-nav-bar w-nav">
      <nav className="max-w-screen-2xl mx-auto px-4 flex justify-between items-center">
        <ul className="nav__links">
          <li className="link"><Link to="/">Home</Link></li>
          <li className="link"><Link to="/shop">Shop</Link></li>
          <li className="link"><Link to="/contact">Contact</Link></li>
        </ul>
        <div className="nav__logo">
          <Link to="/">Lebaba<span>.</span></Link>
        </div>
        <div className="nav__icons relative">
          <span><Link to="/search"><i className="ri-search-line"></i></Link></span>
          <span>
            <Link to="/cart">
              <button className="hover:text-primary">
                <i className="ri-shopping-bag-line"></i>
                <sup className="text-sm inline-block px-1.5 text-white rounded-full bg-primary text-center">
                  {cartItems.length}
                </sup>
              </button>
            </Link>
          </span>
          <span className="relative">
            {user ? (
              <>
                <button onClick={() => setDropdownOpen(!dropdownOpen)} className="text-xl">
                  <i className="ri-user-line"></i>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link to="/profile">
                <i className="ri-user-line text-xl cursor-pointer"></i>
              </Link>
            )}
          </span>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;