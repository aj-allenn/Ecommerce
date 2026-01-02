import React from 'react';
import { useParams } from 'react-router-dom';

export default function ProductDetails({products}) {

    const {id} = useParams();
  return (
    <div>
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} />

      <div>
        {product.images.map((img,index)=>(
            <img key={index} src={img} alt={`Product ${index}`}/>
        ))}
      </div>


      <p>{product.description}</p>
    </div>
  );
}


