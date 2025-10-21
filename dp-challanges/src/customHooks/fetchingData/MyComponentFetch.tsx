import useFetch from "./useFetch"


const MyComponentFetch = () => {


  const {data, isLoading, isError} = useFetch<any>("https://jsonplaceholder.typicode.com/posts");


  console.log(data);

  if ( isError ) {
    return (
      <>
    <h3>Error...</h3>
    <p>{isError}</p>
    </>
  )

  }

  if ( isLoading ) {
    return (
      <p>Loading...</p>
    )
  }



  return (
    <div>
      {data && data.map((info: any) => (
        <div key={info.id}>
          <h3 className="text-xl font-bold">{info.title}</h3>
          <p>
            {info.body}
          </p>
        </div>
      ))}
    </div>
  )
}

export default MyComponentFetch