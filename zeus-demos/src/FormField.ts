import { create } from "zustand";

interface formField {
    label: string;
    type: 'text' | 'number' | 'password' | 'textarea' | 'date' | 'file';
    value: string;
};


interface formFieldProps {
    formFields: formField[];
    addField: (field: formField) => void;
    removeField: (id: number) => void;
    updateField: (index: number, updatedField: formField) => void;
    resetForm: () => void;
};

const useFormFieldStore = create<formFieldProps>((set) =>({

    formFields: [],


    addField: (field) => 
        set((state) => ({formFields: [...state.formFields, field]})),

    removeField: (id) => set((state) => ({formFields: state.formFields.filter((_, i) => i !== id)})),


    updateField: (index, updatedField) => 
        set((state) => (
            {formFields: state.formFields.map((field, i) => i === index ? updatedField : field)}
        )),


        resetForm: () => set({ formFields: [] }),

}));


export default useFormFieldStore;