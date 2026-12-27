import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'; 
import { addNewItem } from './AddtoCartSlice';

const ProductList = () => {
    const[products, setProducts] = useState([])



    const dispatch = useDispatch();

    useEffect(() =>{
        fetch('https://dummyjson.com/products')
        .then((response) => response.json())
        .then((data) => setProducts(data.products));
    }, []);

    const addToCart = (product) => {
        dispatch(addNewItem(product));
    };

  return (
   
      <div className='container'>
        <div className='row'>
            {products.length ? (
                products.map((product) => (
                    <div key={product.id} className="col-md-4 mb-3">
                        <div class="card">
                            <img src={product.thumbnail} class='card-img-top' alt='...'style={{ width: '353px', height: '260px' }} />
                            <div class="card-body">
                                <h5 class="card-title">{product.title.length > 30 ? product.title.slice(0,30) + '...' :product.title}</h5>
                                <p calss="card-text">{product.description.length > 45 ? product.description.slice(0, 37) + '...' : product.description}</p>
                                <p>${product.price}</p>
                                <button className='btn btn-primary' onClick={() => addToCart(product)}> Add To Cart</button>
                            </div>
                        </div>
                    </div>
                         
                   
                       
                ))
            ) : (
                <div className='display-1 mt-3'>Data is Loading...</div>
            )}

        </div>

      </div>
   
  )
}

export default ProductList
