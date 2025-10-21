import { useRef } from "react"


const FocusInput = () => {

    const inputElem = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        inputElem.current?.focus();
    }

    return (
        <div>
            <input type="text" placeholder="Enter your name" ref={inputElem}/>
            <button onClick={handleClick}>Focus</button>
        </div>
    )
}

export default FocusInput