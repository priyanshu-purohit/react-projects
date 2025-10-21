import { useEffect } from "react";
import useMeals from "../useMealStore"

const Meals = () => {

    const { meals, searchQuery, setMeals, setSearchQuery } = useMeals();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood');
                const data = await response.json();
                // console.log(data.meals)
                setMeals(data.meals);
            }
            catch (error) {
                console.log("Error fetching data: ", error);
            }
        };

        fetchData();

    }, []);


    const filterMeals = () => {

        let filteredMeals = meals;

        if ( searchQuery ) {
            filteredMeals = meals.filter((meal) => meal.strMeal.toLowerCase().trim().includes(searchQuery.toLowerCase().trim()))
        };

        return filteredMeals;
    };

    const filteredMeals = filterMeals();

    // console.log(filteredMeals)

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col items-center justify-center space-y-8">
        <h3 className="font-semibold text-4xl text-green-700">Seafood Recipes</h3>
        <input
        className="p-3 border border-green-500 w-[40vh] rounded hover:border-green-700"
        type="text"
        placeholder="Search for a meal..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="flex flex-col gap-y-12">
            {filteredMeals.map((meal) => (
                <div className="rounded shadow-lg flex flex-col items-center">
                    <img
                    className="w-100 h-70 rounded-t object-cover"
                    src={meal.strMealThumb}
                    />
                    <div className="p-10 flex flex-col items-center justify-center">
                        <h4 className="font-semibold text-green-800 text-xl">{meal.strMeal}</h4>
                        <span className="w-full border border-gray-200 mt-3"></span>
                    </div>
                </div>
            ))}
        </div>


    </div>
  )
}

export default Meals