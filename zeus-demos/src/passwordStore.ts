import { create } from "zustand";



type passwordInfo = {
    length: number;
    includeNumbers: boolean;
    includeSymbols: boolean; 
    includeUppercase: boolean,
    includeLowercase: boolean;
    generatedPassword: string;


    setLength: (length: number) => void;
    toggleNumbers: () => void;
    toggleSymbols: () => void;
    toggleUppercase: () => void;
    toggleLowercase: () => void;





    generatePassword: () => void;



};


const usePasswordStore = create<passwordInfo>((set) => ({
    length: 0,
    includeNumbers: true,
    includeSymbols: false,
    includeUppercase: false,
    includeLowercase: false,
    generatedPassword: '',

    setLength: (length) => {
        set((state) => ({
            ...state,
            length: length
        }))
    },
    toggleNumbers: () => set((state) => ({ includeNumbers: !state.includeNumbers })),
    toggleSymbols: () => set((state) => ({ includeSymbols: !state.includeSymbols })),
    toggleUppercase: () => set((state) => ({ includeUppercase: !state.includeUppercase })),
    toggleLowercase: () => set((state) => ({ includeLowercase: !state.includeLowercase })),


    generatePassword: () => {
        set((state) => {
            const numbers = '0123456789';
            const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            const lowercase = 'abcdefghijklmnopqrstuvwxyz';
            const symbols = '!@#$%^&*()-_=+\|[]{};:/?.>';

            let characters = '';

            if (state.includeNumbers) characters += numbers;
            if (state.includeSymbols) characters += symbols;
            if (state.includeUppercase) characters += uppercase;
            if (state.includeLowercase) characters += lowercase;

            let password = '';
            for (let i = 0; i < state.length; i++) {
                password += characters[Math.floor(Math.random() * characters.length)]
            };

            return { generatedPassword: password };

        });
    },



}));

export default usePasswordStore;