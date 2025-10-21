import DataFetcher from "./DataFetcher"


interface User {
    id: number;
    name: string;
};

const MyComponent = () => {

  return (
        <DataFetcher<User[]>
        url="https://jsonplaceholder.typicode.com/users"

        render={(data, isLoading, error) => {
            if ( isLoading )  return <p>Loading...</p>
            if ( error )  return <p>Error... {error}</p>

            return (
                <div>
                {data?.map((info) => (
                    <p key={info.id}>{info.name}</p>
                ))}
                </div>
            )
        }}

        />
    
  )
}

export default MyComponent