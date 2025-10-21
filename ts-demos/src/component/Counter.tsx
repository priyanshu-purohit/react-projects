import { useReducer } from "react"
import { type State, type Action, initialState } from "./counterReducer";




const reducer = (state: State, action: Action) => {

    switch (action.type) {
        case 'INCREMENT':
           return { count: state.count + 1 };
            break;
        case 'DECREMENT':
            return { count: state.count - 1 };
            break;
    }

    return state;

}



const Counter = () => {


    const [state, dispatch] = useReducer(reducer, initialState);


    return (
        <div>
            Count: {state.count}
            <div>
                <button onClick={() => dispatch({type: 'INCREMENT'})}>Increment</button>
                <button onClick={() => dispatch({type: 'DECREMENT'})}>Decrement</button>
            </div>

        </div>
    )
}

export default Counter