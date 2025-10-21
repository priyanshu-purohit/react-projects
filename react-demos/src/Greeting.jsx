import React from 'react'
//USING EXPRESSIONS THAT ARE {}
let greet = "Hello world!";
let name = "John";

const date = new Date();

const Greeting = () => {
    return (
        <div>
            <h1>{greet}</h1>
            <p>
            Date:{date.getDate()}
            </p>
        </div>
    )
}

export default Greeting