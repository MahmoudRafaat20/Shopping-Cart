import React from 'react';
import logo from '../../../public/images/14603825_5484736.jpg';
import { Link } from 'react-router-dom';
import { useCart } from '../Context/CartContext'; 

const Header = () => {
    const { cartProducts } = useCart(); 

    return (
        <>
        <header className='bg-primary'>
            <div className='container d-flex align-items-center justify-content-between text-white'>
              <div>
                  <Link to={"products"}><img src={logo} width={100} height={70} alt="logo" /></Link>
              </div>
               <nav>
                  <ul className='d-flex align-items-center justify-content-between'>
                    <Link to={"cart"} className='position-relative'>
                      <i className='fa-solid fa-cart-shopping text-light'></i>
                      <span className='text-light'>{cartProducts.length}</span>
                    </Link>
                    <Link className='btn text-light' to={"login"}>Log Out</Link>
                  </ul>
               </nav>
            </div>
        </header>  
        </>
    );
};

export default Header;
