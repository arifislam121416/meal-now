import React from 'react';
import './Singlefood.css'

const Singlefood = ({food,addToCart}) => {
    
    return (
         
              <div className='card'>
            <img src={food.strMealThumb} alt="" />
            <h1>{food.strMeal}</h1>
            <div className="card-btn-parent">
                <button onClick={()=>addToCart(food)} className='card-btn'>Add Cart</button>
            </div>
        </div>
    
    );
};

export default Singlefood;