import { useGetAllProductsQuery } from "../service/dummyData"


const AllProducts = () => {

    const { data, isError, isLoading } = useGetAllProductsQuery();


    if ( isError ) {
        return <h1>We have an error...</h1>
    } 

    if ( isLoading ) {
        return <h1>Loading...</h1>
    } 

  return (
    <div>
       {data?.products.map((p) => (
        <div>
            <h1>{p.title}</h1>
            {p.description}
        </div>
       ))}
    </div>
  )
}

export default AllProducts