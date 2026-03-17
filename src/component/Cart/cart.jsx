import React from 'react';

const Cart = ({cart}) => {
    console.log(cart);
    return (
        <div>
            {
                cart.map(cart=><h1>{cart.strMeal}</h1>
                )
            }
        </div>
    );
};

export default Cart;