import { useEffect, useState } from "react";
import { useFilter } from "./FilterContext"
import axios from "axios";
import { Tally3 } from "lucide-react";
import BookCard from "./BookCard";


const MainContent = () => {

  const { searchQuery, selectedCategory, minPrice, maxPrice, keyword } = useFilter();

  const [products, setProducts] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentpage] = useState(1);
  const [dropdownVisible, setDropdownVisible] = useState<boolean>(false);
  const itemsPerPage = 12;


  
  useEffect(() => {
    let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${(currentPage - 1 ) * itemsPerPage}`;
    
    if(keyword) {
      url = `https://dummyjson.com/products/search?q=${keyword}`;
    }
    
    
    axios
    .get(url)
    .then((response) => {
      setProducts(response.data.products)
    })
    .catch ((error) => {
      console.log("Error fetching data: ", error);
    });
    
  }, [currentPage, keyword]);
  


  const getFilteredProducts = () => {
    let filteredProducts = products;
    

    if(selectedCategory) {
      filteredProducts = filteredProducts.filter((product) => 
        product.category === selectedCategory
      );
    };
    
    if(maxPrice !== undefined) {
      filteredProducts = filteredProducts.filter((products) => 
        products.price <= maxPrice
      )
    };

    if(minPrice !== undefined) {
      filteredProducts = filteredProducts.filter((products) => 
        products.price >= minPrice
      )
    };


    if(searchQuery) {
      filteredProducts = filteredProducts.filter((product) => 
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
    };


    if(filter && filter === 'cheap') {
      filteredProducts.sort((a, b) => (a.price > b.price) ? 1 : -1);
    }
    else if(filter && filter === 'expensive') {
      filteredProducts.sort((a, b) => (a.price > b.price) ? -1 : 1);
    }
    else if(filter && filter === 'popular') {
      filteredProducts.sort((a, b) => (a.rating > b.rating) ? 1 : -1);
    }
    
    


    return filteredProducts;
    
  };


  const filteredProducts = getFilteredProducts();
  // console.log(filteredProducts);
  
  const totalProducts = 100;
  const totalPages = Math.ceil(totalProducts / itemsPerPage); //9

  const onPageChange = (page: number) => {
    setCurrentpage(page);
    console.log(products.length);
  }



  const getPaginationButtons = () => {

    const buttons: number[] = [];

    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if(currentPage -2 < 1) {
      endPage = Math.min(totalPages, endPage + (2 - (currentPage)));
    }

    if(currentPage + 2 > totalPages) {
      startPage = Math.max(1,startPage - (2 - (totalPages - currentPage)));
    }

    for(let page = startPage; page <= endPage; page++) {
      buttons.push(page);
    }

    return buttons;
  }

  return (
    <section>
      <div className="mb-5">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <div className="relative mb-5 mt-5">
            <button
            className="border px-4 py-2  rounded-full flex items-center"
            onClick={() => setDropdownVisible(!dropdownVisible)}
            >
              <Tally3 
              />
              {filter === "all" ? "Filter" : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>


            {
              dropdownVisible && (
                <div className="absolute bg-white border border-gray-300 rounded mt-2 w-full">
                  <button
                  className="block px-4 py-2 w-full text-left hover:bg-gray-200"
                  onClick={() => setFilter('all')}
                  >
                    All
                  </button>
                  <button
                  className="block px-4 py-2 w-full text-left hover:bg-gray-200"
                  onClick={() => setFilter('cheap')}
                  >
                    Cheap
                  </button>
                  <button
                  className="block px-4 py-2 w-full text-left hover:bg-gray-200"
                  onClick={() => setFilter('expensive')}
                  >
                    Expensive
                  </button>
                  <button
                  className="block px-4 py-2 w-full text-left hover:bg-gray-200"
                  onClick={() => setFilter('popular')}
                  >
                    Popular
                  </button>
                </div>
              )
            }
          </div>
        </div>


        {/* <div className="grid grid-cols-4 gap-5 sm:grid-cols-3 md:grid-cols-4"> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {
              filteredProducts.map((product) => (
                <BookCard
                key={product.id}
                id={product.id}
                title={product.title}
                image={product.thumbnail}
                price={product.price}
                />
              ))
            }
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center mt-5">
            {/* Previous */}
            <button
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="border rounded px-4 p-2 hover:bg-gray-200"
            >
              Previous
            </button>


            {/* 1,2,3,4,5 */}
            <div className="flex flex-wrap justify-center">
              {
                getPaginationButtons().map((page) => (
                  <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`border px-4 py-2 mx-1 rounded-full ${page === currentPage ? "bg-black text-white": "" }`}
                  >
                    {page}
                  </button>
                ))
              }
            </div>



             {/* Next */}
             <button
             disabled={currentPage === totalPages}
             className="border rounded px-4 p-2 hover:bg-gray-200"
             onClick={() => onPageChange(currentPage + 1)}
             >
              Next
            </button>

        </div>
        
        



        
       

      </div>
    </section>
  )
}

export default MainContent