import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    rating: number;
    images: string[];
}

const ProductPage: React.FC = () => {

    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [products, setProducts] = useState<Product | null>(null);


    useEffect(() => {
        if (id) {
            axios
                .get<Product>(`https://dummyjson.com/products/${id}`)
                .then((response) => {
                    setProducts(response.data);

                })
                .catch((error) => {
                    console.log("Error fetching product data: ", error);
                });
        }
    }, [id]);


    if (!products) return <div>Loading...</div>;

    return (
        <div className="mt-15">

            <button
            className="border rounded bg-black text-white p-2 px-5 hover:shadow-gray-200 hover:shadow-lg"
            onClick={() => navigate(-1)}
            >
                Back
            </button>

            <img
            className="w-[50%] h-auto mb-5"
            src={products.images[0]}
            alt={products.title}
            />
                <h1 className="font-bold opacity-80 text-2xl mb-3">{products.title}</h1>
                <p className="text-gray-500 text-md mb-2 w-[70%]">{products.description}</p>
            <div className="flex">
                <p className="text-gray-800 font-semibold">Price: ${products.price}</p>
                <p className="text-gray-800 font-semibold ml-10">Rating: ${products.rating}</p>
            </div>
        </div>
    )
}

export default ProductPage