import { useActionState } from "react"

const increment = async (previousState, formData) => {
  console.log(formData.get('name'));
  return previousState + 1;
}

const Counter = () => {

  const [state, actionState] = useActionState(increment, 0);

  return (
    <div>

      <form action={actionState}>
      <h1>Count: {state}</h1>
      {/* <button>Increment</button> */}
        <label>
          Name:
          <input type="text" placeholder="Enter your name" name="name"/>
        </label>

          <br/>
        <button type="submit">Submit</button>
      </form>

    </div>
  )
}

export default Counter