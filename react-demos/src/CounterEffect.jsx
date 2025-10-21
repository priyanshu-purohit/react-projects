import React, { useEffect, useState } from 'react'

const CounterEffect = () => {

    const [count, setCount] = useState(0);

    const handleClick = () => {
        setCount(count + 1);
    }

    useEffect(() => {
        document.title=`count: ${count}`
    }, [count])

  return (
    <div>
        The value of count is: {count}
        <br/>
        <button onClick={handleClick}>Increment</button>
    </div>
  )
}

export default CounterEffect