
import useForm from "./useForm";


const MyComponentForm = () => {

    const formValues = {
        name: "",
        age: "",
        hairColor: "",
    };

    const { values, handleInputChange, handleSubmit } = useForm(formValues);



  return (
    <form
    onSubmit={handleSubmit}
    className="flex flex-col space-y-2"
    >
        <input 
        type="text"
        placeholder="Enter you name"
        name="name"
        value={values.name}
        onChange={handleInputChange}
        className="border w-[50%] p-2 rounded"
        />
        <input 
        type="number"
        placeholder="Enter you age"
        name="age"
        value={values.age}
        onChange={handleInputChange}
        className="border w-[50%] p-2 rounded"
        />
        <input 
        type="text"
        placeholder="Enter you Hair Color"
        name="hairColor"
        value={values.hairColor}
        onChange={handleInputChange}
        className="border w-[50%] p-2 rounded"
        />

        <button
        type="submit"
        className="self-start bg-black text-white p-2 px-3 rounded"
        >
            Submit
        </button>
    </form>
  )
}

export default MyComponentForm