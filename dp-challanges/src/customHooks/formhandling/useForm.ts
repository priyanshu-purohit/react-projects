import { useState } from "react";



const useForm = <T>(initialvalues: T) => {

    const [values, setValues] = useState<T>(initialvalues);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValues({
            ...values,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log(values);
    }


    return {values, handleInputChange, handleSubmit};
};

export default useForm;