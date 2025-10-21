import React from 'react'
import { useReducer } from 'react'
import { initialState, counterReducer } from '../component/CounterReducer';



/*The useReducer hook in React is a powerful alternative to useState when managing complex state logic, especially when the next state depends on the previous state or when the state involves multiple sub-values.
-----------------------------
state: Current state value.

dispatch: Function to send actions to the reducer.

reducer: A function that determines how state changes.

initialState: The starting value of the state.*/


const Counter1 = () => {
  const [ state, dispatch ] = useReducer(counterReducer, initialState);
  return (
    <div>
      <h1>count: {state.count}</h1>
      <button onClick={() => { dispatch({type: 'increment'})}}>+</button>
      <button onClick={() => { dispatch({type: 'decrement'})}}>-</button>
      <br/>
      <button onClick={() => { dispatch({type: 'incrementByAmt', payload: 5})}}>Increment by 5</button>
      <button onClick={() => { dispatch({type: 'decrementByAmt', payload: 2})}}>Decrement by 2</button>
      
    </div>
  )
}

export default Counter1