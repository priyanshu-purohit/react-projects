

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
};

interface ProductListProp {
  products?: Product[] | null;
}

const ProductList = ({ products }: ProductListProp) => {

  console.log("Products- ", products)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products?.map((product) => (
        <div
        key={product.id}
        className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-lg transition-shadow"
        >
          <img
          src={product.image}
          alt={product.title}
          className="h-40 w-auto object-contain mb-4"
          />
          <h3 className="text-lg font-semibold text-center mb-2">{product.title}</h3>
          <p className="text-gray-600 text-sm text-center mb-2 line-clamp-3">{product.description}</p>
          <span className="text-green-600 font-bold mt-auto">Price- {product.price}</span>

        </div>
      ))}
    </div>
  )
}

export default ProductList