import { useEffect, useState } from "react";


const useLocaleStorage =<T,> (key: string, value: T) => {

    const [storedValue, setStoredValue] = useState<T>(() => {
        try{
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : value;
        } catch (error) {
            console.log(`Error reading localStorage key "${key}":`, error);
            return value;
        }
    });

    const setValue = (value: T | ((val: T) => T)) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(value);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.error(`Error setting localStorage key “${key}”:`, error);
        } 
    }


    useEffect(() => {
        const handleStorageChange = () => {
            const item = window.localStorage.getItem(key);
            item ? setStoredValue(JSON.parse(item)) : setStoredValue(value);
        };

        window.removeEventListener('storage', handleStorageChange);
    }, [key, value]);

    
    return [storedValue, setValue] as const;
};

export default useLocaleStorage;