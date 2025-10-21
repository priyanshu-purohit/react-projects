interface FormFieldProps {
    index: number;
    field: {
        label: string;
        type: "text" | "number" | "password" | "textarea" | "date" | "file";
        value: string;
    };
    onUpdate: (index: number, updatedField: {
        label: string;
        type: "text" | "number" | "password" | "textarea" | "date" | "file";
        value: string;
    }) => void;
    onRemove: (index: number) => void;
}

const FormField: React.FC<FormFieldProps> = ({ index, field, onUpdate, onRemove }) => {


    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        onUpdate(index, {...field, value: e.target.value});
    };

    const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        onRemove(index);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onUpdate(index, {...field, value: e.target.files ? Array.from(e.target.files).map(file => file.name).join(',') : "" })
    };

   

  return (
    <div className="w-full p-4 bg-neutral-100 rounded-lg shadow flex flex-col gap-y-3">
        <label className="font-semibold">{field.label}</label>

        {
            field.type.toLowerCase() === "textarea" ? 
            (<textarea 
                onChange={handleChange}
                value={field.value}
                name={field.type}
                className="border border-gray-500 rounded p-2"
            />) 
            : 
            field.type === "file" ? 
            (<input
                type="file" 
                onChange={handleFileChange} 
                name={field.type}
                className="border border-gray-500 p-2 rounded text-sm"
            />) 
            : 
            (<input
                type={field.type} 
                // value={field.type === "file" ? "" : field.value}
                value={field.value}
                name={field.type}
                onChange={handleChange}
                className="border border-gray-500 p-2 rounded"
            />)
        }

        <button 
        onClick={handleRemove}
        className="self-start p-2 px-4 bg-red-500 text-white rounded"
        >
            Remove
        </button>

    </div>
  )
}

export default FormField