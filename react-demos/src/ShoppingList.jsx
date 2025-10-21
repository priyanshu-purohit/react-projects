import React, { useState } from 'react'

const ShoppingList = () => {

    const [items, setItems] = useState([]);
    const [itemsObj, setItemsObj] = useState({
        name: "",
        quantity: "",
    });


    const handleChange = (event) => {
        const {name, value} = event.target;
        setItemsObj( (prevState) => ( {
            ...prevState,
            [name]: value,

        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        setItems( [...items, itemsObj ]);
        setItemsObj( { name: "", quantity: "" } );
    }

  return (
    <div>

        <h1> Add Items </h1>

        <form onSubmit={handleSubmit}>

            <label>
                Item name:
                <input type = "text" name = "name" value = {itemsObj.name} onChange={handleChange}  />
            </label>
            <br/>
            <label>
                Quantity:
                <input type = "number" name = "quantity" value = {itemsObj.quantity} onChange={handleChange}  />
            </label>

            <br/>
            <button type = "submit"> ADD </button>

        </form>


        <h2> Your list contains: </h2>

        <ul>
            Item : Quantity
            {
                items.map( (item, index) => {
                    return (<li key={index}>{item.name} : {item.quantity}</li>)
                })
            }
        </ul>


    </div>
  )
}

export default ShoppingList