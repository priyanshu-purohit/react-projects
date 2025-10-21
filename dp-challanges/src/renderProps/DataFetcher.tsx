import React, { useEffect, useState } from "react"


interface DataFetcherProps<T> {
    url: string;
    render: (data: T | null, isLoading: boolean, error: string) => React.ReactNode
}

const DataFetcher = <T,>({ url, render }: DataFetcherProps<T>) => {

    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(url);
                const data = await response.json();
                setData(data);
            } catch (error) {
                if ( error instanceof Error ) {
                    setError( error.message );
                }
            }
            finally {
                setIsLoading(false);
            };
        };
        fetchData();
    }, [url]);

  return render(data, isLoading, error );
}

export default DataFetcher;