import React, { useEffect, useState, type ReactNode } from "react";

interface DataSourceProp<T> {
    getDataFunc?: () => Promise<T>;
    resourceName: string;
    children: ReactNode;
};


const DataSource = <T,>({ getDataFunc, resourceName, children }: DataSourceProp<T>) => {

    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            if ( getDataFunc ) {
                try {
                    const response = await getDataFunc();
                    setData(response);
                } catch (error) {
                    setError("Failed to fetch data");
                }
            }
        }

        fetchData();
    }, [getDataFunc]);


    return (
        <>
        {
            error ? (
                <p style={{ color: "red" }}>{error}</p>
            ) : (
                React.Children.map(children, (child) => {
                    if ( React.isValidElement(child)) {
                        return React.cloneElement(child, {
                            [resourceName]: data,
                        });
                    }
                    return child;
                })
            )
        }
        </>
    )
}

export default DataSource