import React, { useEffect } from 'react'
import { useState } from 'react';







const ProductInfo = () => {
       const [data, setData] = useState([]);


       useEffect(() => {
              async function getData() {
                     const response = await fetch("https://jsonplaceholder.typicode.com/posts");
                     const data = await response.json();

                     if (data && data.length) setData(data);
              };

              getData();
       })

       return (
              <div>
                     {data.map(items=>(
                            <ul key={items.id}>
                                   <li>{items.title}</li>
                                   <li>body={items.body}</li>
                            </ul>
                     ))}
              </div>
       )


       
             
       





}

export default ProductInfo