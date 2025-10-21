import { createContext, useState, type ReactNode } from "react"


interface CreateContextProps {
    color: string;
    toggleColor: () => void;
}

interface ThemeType {
    children: ReactNode;
}

export const Context = createContext< CreateContextProps | null >(null);

if( !Context ) {
    throw new Error ('Error');
}

const Theme = ({ children }: ThemeType) => {

    const [color, setColor] = useState<string>('light');

    const toggleColor = () => {

        setColor(color === 'light' ? 'dark' : 'light'); 

    }

  return (
    <Context.Provider value={{ color, toggleColor }}>
        {children}
    </Context.Provider>
  )
}

export default Theme