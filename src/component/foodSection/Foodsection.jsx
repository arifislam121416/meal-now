import React, { use, useState } from 'react';
import Singlefood from '../singlefood/Singlefood';
import Cart from '../Cart/cart';

const Foodsection = ({foodDataRes}) => {
const data =use(foodDataRes)
const foods =data.meals
const [cart,setCart] =useState([]);
const addToCart =(foodData) =>{
setCart([...cart,foodData])
}
const handleBtn =()=>{
   setCart([])

}
    return (
        <div className='card-parent'>
        <div  className='card-container'>
        {
            foods.map(food=><Singlefood key={food.idMeal} addToCart={addToCart} food={food}></Singlefood>)
        } 
        </div>
         <div className="card-container-2">
                <h1>Add Cart:-</h1>
                <Cart cart={cart}></Cart>
                 <button onClick={handleBtn} className='card-btn'>Order</button>
            </div>
            
        </div>
    );
};

export default Foodsection;