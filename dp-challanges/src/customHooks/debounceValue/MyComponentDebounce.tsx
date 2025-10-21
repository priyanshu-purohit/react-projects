import { useState } from "react"
import { useDebounce } from "./useDebounce";
import usePrevious from "./usePrevious";


const MyComponentDebounce = () => {

    const [initialValue, setInitialValue] = useState("");

    const debouncedValue = useDebounce(initialValue, 1000);
    const previousValue = usePrevious(initialValue);


  return (
    <div>
        <input
        type="text"
        value={initialValue}
        onChange={(e) => setInitialValue(e.target.value)}
        placeholder="Enter the Debounce Value"
        />

        <p>Debounced Value: {debouncedValue}</p>
        <p>previous Value: {previousValue}</p>
    </div>
  )
}

export default MyComponentDebounce