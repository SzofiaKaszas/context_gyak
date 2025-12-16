import { useState } from "react";
import type Products from "./interfaces";
import { Product } from "./Product";

export function ProductList(){
    const [products, setProducts] = useState<Products[]>([
    { id: 1, name: "Laptop", bio: "This is a laptop", price: 300000 },
    { id: 2, name: "Phone", bio: "This is a phone", price: 200000 },
    { id: 3, name: "Tablet", bio: "This is a tablet", price: 150000 },
    { id: 4, name: "Monitor", bio: "This is a monitor", price: 80000 }
  ]);

  let sum = 0;
  products.forEach(element => {
    sum += element.price
  });

  let average = sum / products.length

  return(
    <div className="row">
      {products.map(product => (
        <Product key={product.id} {...product}/>
      ))}
      <h3>Average price: {average}</h3>
    </div>
  )
}