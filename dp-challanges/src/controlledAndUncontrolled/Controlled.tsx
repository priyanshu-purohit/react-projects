import { useState } from "react"


const Controlled = () => {

    const [name, setName] = useState<string>("");
    const [age, setAge] = useState<string>("");
    const [hairColor, setHairColor] = useState<string>("");

    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();


        console.log(name);
        console.log(age);
        console.log(hairColor);
    };



  return (
    <form
    onSubmit={handleSubmit}
    className="p-2 flex flex-col"
    >
        <input
        type="text"
        placeholder="Enter your name"
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="p-2 w-100 mb-3 border rounded"
        />
        <input
        type="number"
        placeholder="Enter your age"
        name="age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        className="p-2 w-100 mb-3 border rounded"
        />
        <input
        type="text"
        placeholder="Enter your hair color"
        name="haircolor"
        value={hairColor}
        onChange={(e) => setHairColor(e.target.value)}
        className="p-2 w-100 mb-3 border rounded"
        />
        <button
        type="submit"
        className="self-start p-2 px-3 bg-black text-white rounded"
        >
            Submit
        </button>
    </form>
  )
}

export default Controlled