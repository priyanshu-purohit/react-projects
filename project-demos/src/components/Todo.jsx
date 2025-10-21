import React, { useState } from 'react'

const Todo = () => {


  const [toDo, setToDo] = useState([]);
  const [input, setInput] = useState('');

  const handleChange = (e) => {

    setInput(e.target.value);

  };


  const handleSubmit = () => {

   setToDo( (todo) => {
      return todo.concat({
        text: input,
        id: Math.floor( Math.random() * 100 ),
      })
   });


    setInput('');
    
  };


  const removeTodo = id => 
    setToDo((todo) => todo.filter((t) => t.id !== id));


  return (
    <div>
      <h1>To Do List</h1>

     
        <label>
          Add to do:
          <input placeholder='Enter' value={input} type='text' onChange={handleChange} />
        </label>

        <button  onClick={handleSubmit}>Add</button>
      

      <h2>To do list:</h2>

      <ul>
        {toDo.map((item) => (
            <li key={item.id}>
              <span>{item.text}</span>
              <button onClick={() => removeTodo(item.id)}>Remove</button>
            </li>
          ))}
      </ul>
    </div>
  )
}

export default Todo