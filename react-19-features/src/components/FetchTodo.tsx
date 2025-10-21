import { use } from "react"

const fetchData = async () => {

  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  // console.log(typeof window === "undefined" ? "Server" : "Client");
  return res.json();
}

const FetchTodo = () => {
  const data = use(fetchData());

  return (
    <div>
      {data.title}

    </div>
  )
}

export default FetchTodo