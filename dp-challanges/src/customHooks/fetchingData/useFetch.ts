import { useEffect, useState } from "react";



const useFetch = <T>(url: string)  => {

    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isError, setIsError] = useState<string | null>(null);



    useEffect(() => {
        const fetchData = async () => {

            try {
                const response = await fetch(url);
                const data = await response.json();
                setData(data);
            } catch (error: any) {
                setIsError(error.message);
            }
            finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [url]);

    return {data, isLoading, isError};
};

export default useFetch;