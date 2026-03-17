import React from 'react';
import Navimg from './imgi_54_logo-food-company-that-says-sun-sun-sunflower_917213-253424.png'

const Navbar = () => {
    return (
            <nav className='navbar'>
                <div className='navbar-left'>
<img src={Navimg} alt="" />
<h1>Meal Now</h1>
                </div>
                <div className='navbar-right'>
                <p>Home</p>
                <p>Contact</p>
                <p>Blogs</p>
                <button style={{padding:"10px",backgroundColor:"green",color:"white"}}>Order Now</button>
                </div>
            </nav>
        
    );
};

export default Navbar;