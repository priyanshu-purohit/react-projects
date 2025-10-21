
import useLocaleStorage from "./useLocaleStorage";


const MyComponent = () => {



  const [ storedValue, setValue ] = useLocaleStorage("theme", "light");



const toggleTheme = () => { 
  setValue((prev) => prev === "light" ?  "dark" : "light");
};



  return (
    <div
    style={{ 
      backgroundColor: storedValue === "light" ? "#fff" : "#333",
      color: storedValue === "light" ? "#000" : "#fff",
      padding: "20px",
    }}
    >
      <h1>Current Theme- {storedValue}</h1>
      <button
      onClick={toggleTheme}
      >
        Toggle Theme
      </button>
    </div>
  )
}

export default MyComponent