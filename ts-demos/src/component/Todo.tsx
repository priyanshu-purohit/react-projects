import { useState } from "react"

interface Todos {
    id: number;
    task: string;
    completed: boolean;
}

const Todo = () => {

    const [todo, setTodo] = useState<Todos[]>([]);


    const addTodo = (task: string) => {

        const newTodo = {
            id: todo.length + 1,
            task,
            completed: false,

        };

        setTodo((prevTodo) => (
            [ ...prevTodo, newTodo ]
        ));
        console.log(todo)
    };


    return (
        <div>
            <h2>Todo List</h2>

            <button onClick={() => addTodo('New Todo')}>Add</button>

            <h3>Todos:</h3>

            <ul>
                {todo.map((items) => (
                    <li key={items.id}>
                        {items.task} {items.completed ? '(completed)' : ''}
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default Todo