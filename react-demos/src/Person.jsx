import React from 'react'


//PROPS-Props (short for properties) are how you pass data from one React component to another — usually from parent to child.They allow components to be dynamic and reusable.

 




//USING PROPS
const Person = (props) => {
  return (
    <div>
        <h2>{props.name}</h2>
        <p>{props.age}</p>
    </div>
  )
}

export default Person


//