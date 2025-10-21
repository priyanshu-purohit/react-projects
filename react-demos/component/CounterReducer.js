const initialState = { count: 0 };



const counterReducer = (state, action) => {
    switch(action.type){
        case 'increment':
            return {count: state.count +1 };
            break;
        case 'decrement':
            return {count: state.count - 1};
            break;
        case 'incrementByAmt':
            return {count: state.count + action.payload};
        case 'decrementByAmt':
            return {count: state.count - action.payload};
        default:
            return {state};
        
    }
}

export {initialState, counterReducer};