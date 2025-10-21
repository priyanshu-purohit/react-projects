// import ExpenseTracker from "./components/ExpenseTracker"
// import Meals from "./components/Meals"
// import PasswordGenerator from "./components/PasswordGenerator"
// import RecipeApp from "./components/RecipeApp"
// import SidebarTasklist from "./components/SidebarTasklist";
// import FormBuilder from "./components/FormBuilder"
import { data } from "./db/data";
import SidebarWatch from "./components/SidebarWatch";
import ProductCardWatch from "./components/ProductCardWatch";
import { useFilterStore } from "./useWatchStore";

// import QuizLayout from "./components/QuizLayout";


interface ItemsProps {
  selectedCountries: string[],
  selectedColor: string[],
  selectedPriceRange: { min: number, max: number } | null,
};

interface FilteredItemsProps {
  items: ItemsProps[],
};




const App = () => {

  const { selectedCountries, selectedColors, selectedPriceRange } = useFilterStore((state) => state);

  interface Product {
    id: string;
    country: string;
    img: Record<string, string>;
    price: number;
  }

  const filteredData = data.filter((item) => {

    const matchedCountries = selectedCountries.length === 0 || selectedCountries.includes(item.country);

    const matchedColors = selectedColors.length === 0 || Object.keys(item.img).some((color) => selectedColors.includes(color));

    const matchedPriceRange = selectedPriceRange ? item.price >= selectedPriceRange.min && item.price <= selectedPriceRange?.max : true


    return matchedCountries && matchedColors && matchedPriceRange;

})


  return (
    <>
      {/* <div>
      <RecipeApp />
      </div> */}
      {/* <div> */}
      {/* <ExpenseTracker /> */}
      {/* <PasswordGenerator /> */}
      {/* <Meals /> */}
      {/* <FormBuilder /> */}
      {/* </div> */}
      {/* <QuizLayout /> */}
      <SidebarWatch />
      <div className="p-4 flex flex-wrap justify-center items-center">
        {/* <div className="p-4 flex flex-wrap justify-center items-center "> */}
        {
          filteredData.map((product: any) => (
            <ProductCardWatch key={product.id} product={product} />
          ))
        }
      </div>



    </>
  )

}

export default App;