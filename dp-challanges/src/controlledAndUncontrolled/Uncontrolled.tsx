import { useRef } from "react"


type formDataType = {
    name: string;
    age: string;
    hairColor: string;
};


const Uncontrolled = () => {

    const nameElementRef = useRef<HTMLInputElement>(null);
    const ageElementRef = useRef<HTMLInputElement>(null);
    const hairColorElementRef = useRef<HTMLInputElement>(null);


    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement> ) => {

        e.preventDefault();
        const formData: formDataType = {
            name: nameElementRef.current?.value?? "",
            age: ageElementRef.current?.value?? "",
            hairColor: hairColorElementRef.current?.value?? "",
        }

        console.log(formData);
    };

  return (
    <form
    className="p-2 flex flex-col"
    >
        <input
        ref={nameElementRef}
        type="text"
        placeholder="Enter your name"
        className="p-2 w-100 mb-3 border rounded"
        />
        <input
        ref={ageElementRef}
        type="number"
        placeholder="Enter your age"
        className="p-2 w-100 mb-3 border rounded"
        />
        <input
        ref={hairColorElementRef}
        type="text"
        placeholder="Enter your hair color"
        className="p-2 w-100 mb-3 border rounded"
        />
        <button
        onClick={handleSubmit}
        className="self-start p-2 px-3 bg-black text-white rounded"
        >
            Submit
        </button>
    </form>
  )
}

export default Uncontrolled