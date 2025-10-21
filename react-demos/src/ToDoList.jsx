import React, { useState } from 'react'

/*STATE= State is a way to store data inside a component — data that can change over time.
count: the current value (state)

setCount: a function that changes the value

useState(0): initializes the state with 0*/


/*HOOKS= Hooks are special functions that let you use React features (like state, side effects, etc.) inside functional components.Before hooks, these features were only available in class components. Now, hooks let you use them in function components, which are simpler and more common.
useState()	Lets you add state to a function component
useEffect()	Lets you run code when the component renders/updates
useRef()	Lets you reference a DOM element or persist values
useContext()	Lets you use global state with Context API*/



const ToDoList = () => {

    const [items, setItems] = useState([]);
    const [inputValue, setInputvalue] = useState('');



    function handleSubmit(event) {
        event.preventDefault() //PREVENTS FROM RELODING OF THE PAGE ON SUBMIT


        if (inputValue.trim()) {
            setItems( [...items, inputValue] );
        }
    }

    function handleChange (e ) {
        setInputvalue( e.target.value );
    }

    

    return (
        <div>
            <h1> To do List </h1>

            <form onSubmit={handleSubmit}> 

                <label htmlFor='items'>
                     Add items:-      
                </label>

                <input
                    type="text"
                    placeholder="Add items to you list"
                    value={inputValue}
                    onChange={ handleChange }
                />

                <button type="submit">
                    Add to do
                </button>

               

            </form>


            <ul>
                {items.map( (item, index) =>{
                    return (<li key = {index}> { item } </li>)
                })}
            </ul>

        </div>

    )
}

export default ToDoList