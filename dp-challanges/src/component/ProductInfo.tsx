
interface ProductProps {
    name: string;
    description: string;
    price: number;
    rating: number;
    imageUrl: string;
};

interface ProductInfoProps {
    products: ProductProps;
};

const ProductInfo = ({ products }: ProductInfoProps) => {

    const { name, description, price, rating, imageUrl } = products;

    const halfRating = 5 - rating;
    let fullRating = Math.floor(rating);

  return (
    <div>
        <h3>{name}</h3>
        <p>{description}</p>
        <span>Price- {price}</span>

        
            {
                [...Array(fullRating)].map((_, i) => (
                    <span key={i}>&#9733;</span>
                ))
            }

            {
               halfRating && ([...Array(1)].map((_, i) => (
                    <span key={i}>⯨</span>
                )))
            }


        <img
        className="w-100 h-100"
        src={imageUrl}
        alt={name}
        />
    </div>
  )
}

export default ProductInfo