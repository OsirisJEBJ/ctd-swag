
import ctdLogo from '../../assets/icons/mono-blue-logo.svg';
import shoppingCart from '../../assets/icons/shoppingCart.svg';

function Header({ cart, handleOpenCart, handleLogout, user,handleOpenAuthDialog}) {
   function getItemCount() {
    return cart.reduce((acc, item) => acc + item.itemCount, 0);
  }

  return (
    <header>
      <div className="siteBranding">
        <img src={ctdLogo} alt="Code The Dream Logo" />
        <h1>CTD Swag</h1>
      </div>
      <div className='userActions'>
  {user.id ? (
  <>
    <span>Hi, {user.firstName}</span>
    <button className="authButton signOut" onClick={handleLogout}>
      Sign out
    </button>
  </>
) : (
  <>
    <button
      className="authButton"
      onClick={() => handleOpenAuthDialog("login")}
    >
      Log in
    </button>

    <button
      className="authButton"
      onClick={() => handleOpenAuthDialog("register")}
    >
      Register
    </button>
  </>
)}

      </div>
      
      <div className="shoppingCart">
        <button type="button" onClick={handleOpenCart}>
          <img src={shoppingCart} alt="" />
          <p className="cartCount">{getItemCount()}</p>
        </button>
      </div>
    </header>
  );
}

export default Header;