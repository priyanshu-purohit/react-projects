import { useState } from "react";
import useFormFieldStore from "../FormField"
import FormField from "./FormField";


interface newField {
    label: string;
    type: "text" | "number" | "password" | "textarea" | "date" | "file";
    value: string;
};




const FormBuilder = () => {


    const { formFields, addField, removeField, updateField, resetForm } = useFormFieldStore();


    
    const [newField, setNewField] = useState<newField>({
        label: "",
        type: "text",
        value: "",
    });

    const handleAddField = () => {
        addField(newField);

        setNewField({
            label: "",
            type: "text",
            value: "",
        });
    };

    const handleFieldInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        console.log(e.target.name);
        setNewField((prev) => (
            {...prev, [name]: value}
        ));
        // console.log(newField)
    };

    const handleUpdateField = (index: number, updatedField: newField) => {
        updateField(index, updatedField);
    };

    const handleRemoveField = (index: number) => {
        removeField(index);
    };



  return (
    <div className="min-h-screen p-15 flex flex-col items-center gap-y-4">
        <h1 className="font-bold text-4xl text-gray-800">Form Builder</h1>
        <div className="w-[50vh] bg-white shadow-lg p-5 flex flex-col gap-y-5">
            <input
            className="p-2 border border-gray-400 rounded"
            type="text"
            name="label"
            placeholder="Field Label"
            value={newField.label}
            onChange={handleFieldInputChange}
            />

            <select
            value={newField.type}
            name="type"
            onChange={handleFieldInputChange}
            className="p-2 border border-gray-400 bg-gray-50 rounded"
            >
                <option className="bg-gray-50">Text</option>
                <option className="bg-gray-50">Number</option>
                <option className="bg-gray-50">Password</option>
                <option className="bg-gray-50">Textarea</option>
                <option className="bg-gray-50">Date</option>
                <option className="bg-gray-50">File</option>
            </select>
            <button
            onClick={handleAddField}
            className="bg-blue-500 rounded p-2 text-white"
            >
                Add Field
            </button>
            <button
            onClick={resetForm}
            className="bg-red-500 rounded p-2 text-white"
            >
                Reset Field
            </button>


        <form>
            {formFields.map((field, index) => (
                <FormField
                key={index}
                index={index}
                field={field}
                onUpdate={handleUpdateField}
                onRemove={handleRemoveField}
                />
            ))}
        </form>


        </div>












    </div>
  )
}

export default FormBuilder