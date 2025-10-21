import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useProuductStore } from "../useWatchStore";
import { useEffect } from "react";

interface Product {
  id: string;
  title: string;
  price: number;
  img: {
    black: string;
    [key: string]: string;
  };
};

interface ProductCardProps {
  product: Product;
};


const ProductCardWatch = ({ product }: ProductCardProps) => {

  const { productStates, setproductImage, setProductHover, initalizeProduct } = useProuductStore();

  const productState = productStates[product.id] || {};
  const currentImage = productState.currentImage || product.img.black;
  const hover = productState.hover || false;
  const images = Object.values(product.img);
  
  useEffect(() => {
    initalizeProduct( product.id, product.img.black );
  },[product.id]);

  const doAnything = () => {
    console.log(product.id)
    console.log(images)
    console.log(images.indexOf(currentImage))
    console.log(currentImage)
    console.log(productState)
  };


  const selectNext = () => {
    const currentIndex = images.indexOf(currentImage);
    const nextIndex = (currentIndex + 1) % images.length;
    setproductImage(product.id, images[nextIndex]);
  };

  const selectPrev = () => {
    const currentIndex = images.indexOf( currentImage );
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setproductImage(product.id, images[prevIndex]);
  };

  return (
    <div
      onMouseEnter={() => setProductHover(product.id, true)}
      onMouseLeave={() => setProductHover(product.id, false)}
      className="w-[20rem] m-[1rem] ml-[3rem] p-4 bg-neutral-100 rounded"
    >
      <div
        className="relative space-y-1 flex flex-col items-center"
      >
        <img
          src={currentImage}
          className="p-2 w-[12rem] h-[20rem] rounded object-cover "
        />

        {
          hover && 
          (<div className="absolute top-1/2 w-full flex justify-between">
            <button
            onClick={selectPrev}
            className="w-10 h-10 rounded-full hover:bg-gray-300 flex items-center justify-center"
            >
              <FaChevronLeft />
            </button>
            <button
            onClick={selectNext}
            className="w-10 h-10 rounded-full hover:bg-gray-300 flex items-center justify-center"
            >
              <FaChevronRight />
            </button>
            
          </div>)
        }



        <div
          className="flex flex-col space-y-1"
        >
          <span className="font-semibold">{product.title}</span>
          <span>Price- ${product.price}</span>

        </div>
        <button
        onClick={doAnything}
        >
          Do Anything
        </button>
      </div>
    </div>
  )
}

export default ProductCardWatch