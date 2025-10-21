import { Link } from "react-router-dom";


interface BookCardProps {
    id: number;
    title: string;
    image: string;
    price: number;
}



const BookCard: React.FC<BookCardProps> = ({ id, title, image, price }) => {
    return (
        <div className="shadow p-4 rounded hover:shadow-lg">
            <Link to={`/product/${id}`}>
                <img
                    className="w-full h-32 object-cover mb-2"
                    src={image}
                    alt={title} />

                <div className="flex flex-col mt-2">
                    <h2 className="font-bold">{title}</h2>
                    <p>${price}</p>

                </div>
            </Link>
        </div>




    )
}

export default BookCard