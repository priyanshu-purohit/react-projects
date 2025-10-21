type State = {
    count: number;
}

type Action = {type: 'INCREMENT'} | {type: 'DECREMENT'};

const initialState: State = {
    count: 0,
}

export { type State, type Action, initialState } 