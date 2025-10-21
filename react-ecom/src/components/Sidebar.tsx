import { useEffect, useState } from "react"
import { useFilter } from "./FilterContext";


interface Product {
    category: string;
}

interface FetchResponse {
    products: Product[];
}

const Sidebar = () => {

    const {
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        setKeyword,
    } = useFilter();




    const [categories, setCategories] = useState<string[]>([]);

    const [keywords] = useState([
        "apple",
        "watch",
        "Fashion",
        "trend",
        "shoes",
        "shirt",
    ]);



    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('https://dummyjson.com/products');
                const data: FetchResponse = await response.json();


                const uniqueCategories = Array.from(new Set(data.products.map((product) => product.category)));
                setCategories(uniqueCategories);
            }
            catch (error) {
                console.log("Error fetching products:", error);
            }
        }

        fetchCategories();
    }, []);


    const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setMaxPrice(value ? parseFloat(value) : undefined);
    }

    const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setMinPrice(value ? parseFloat(value) : undefined);
    }


    const handleRadioChangeCategories = (category: string) => {
        setSelectedCategory(category);
        console.log(selectedCategory);
        
    }


    const handleKeywordChange = (keyword: string) => {
        setKeyword(keyword);
    }

    const handleResetChange = () => {
        setSearchQuery('');
        setSelectedCategory('');
        setMinPrice(undefined);
        setMaxPrice(undefined);
        setKeyword('');
        // console.log(searchQuery);
        // console.log(selectedCategory)
        // console.log(minPrice)
        // console.log(maxPrice)
        // console.log(keywords)
    }






    return (
        <div className="w-64 p-5 h-screen">
            <h3 className="font-bold text-2xl mb-4 mt-10">React Store</h3>
            <section>
                <input
                    type="text"
                    placeholder="Search products"
                    className="border-2 border-gray-500 p-2 px-2 rounded sm:mb-0"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />

                <div className="flex justify-center items-center">
                    <input
                        type="number"
                        placeholder="MIN"
                        className="border-2  border-gray-500 px-5 py-3 mb-5 mt-2 w-full"
                        value={minPrice ?? undefined}
                        onChange={handleMinChange}
                    />

                    <input
                        type="number"
                        placeholder="MAX"
                        className="border-2 border-gray-500 mr-2 px-5 py-3 mb-3 w-full"
                        value={maxPrice ?? undefined}
                        onChange={handleMaxChange}
                    />
                </div>




                {/* Categories Section */}

                <div className="mb-5">
                    <h3 className="text-xl font-semibold mb-3">Categories</h3>

                    <div className="mb-5">
                        {categories.map((category, index) => (
                            <label key={index} className="block mb-2">
                                <input
                                    type="radio"
                                    name="category"
                                    className="mr-2 w-[16px] h-[16px]"
                                    value={category}
                                    onChange={() => {
                                        handleRadioChangeCategories(category);
                                        // console.log(category);
                                    }}
                                    checked={selectedCategory === category}
                                />
                                {category.toUpperCase()}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Keywords */}

                <div>
                    <h3 className="text-xl font-semibold mb-3">Keywords</h3>
                    <div>
                        {keywords.map((keyword, index) => (
                            <button
                                key={index}
                                className="block mb-2 px-4 py-2 w-full text-left border  border-gray-500 rounded hover:bg-gray-200"
                                value={keyword}
                                onClick={() => handleKeywordChange(keyword)}
                            >
                                {keyword.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>


                <button
                    className="block w-full p-3 mb-[4rem] mt-5 px-4 text-md bg-black text-white rounded hover:shadow-lg"
                    onClick={handleResetChange}
                >
                    Reset Filters
                </button>

            </section>
        </div>
    )
}

export default Sidebar