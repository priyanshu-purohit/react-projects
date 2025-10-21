import { useState } from "react";
import useStore from "../store"

interface RecipeProps {
  name: string;
  ingredients: string;
  instructions: string;
}

interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string;
}

const RecipeApp = () => {


  const { recipes, addRecipe, removeRecipe } = useStore();

  const [recipe, setRecipe] = useState<RecipeProps>({
    name: "",
    ingredients: "",
    instructions: "",
  });
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);



  const handleAddRecipe = () => {
    const { name, ingredients, instructions } = recipe;

    if (name === '' && ingredients === '' && instructions === '')
      return;

    const newRecipe = {
      id: Date.now(),
      name: name,
      ingredients: ingredients.split(','),
      instructions: instructions,
    }

    addRecipe(newRecipe)

    setRecipe({
      name: '',
      ingredients: '',
      instructions: '',
    });

  };

  const handleEditingRecipe = (recipe: Recipe) => {
    const editingRecipe = {
      name: recipe.name,
      ingredients: recipe.ingredients.join(','),
      instructions: recipe.instructions,
    };

    setRecipe(editingRecipe);

    setEditingRecipe(recipe);

  };


  const handleUpdateRecipe = () => {
    const { name, ingredients, instructions } = recipe;
    
    if (name === '' && ingredients === '' && instructions === '')
      return;

    if (editingRecipe) {
      removeRecipe(editingRecipe.id);

      const newEditedRecipe = {
        id: Date.now(),
        name: name,
        ingredients: ingredients.split(','),
        instructions: instructions,
      };

      addRecipe(newEditedRecipe);

      setRecipe({
        name: '',
        ingredients: '',
        instructions: '',
      });
    }

  };

  const handleCancelRecipe = () => {

    setEditingRecipe(null);

    setRecipe({
        name: '',
        ingredients: '',
        instructions: '',
      });

  };


  const handleSetInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setRecipe((prev) => (
      { ...prev, [e.target.name]: e.target.value }
    ))
  };




  return (
    <div className="bg-green-100 min-h-screen flex justify-center items-center overflow-y-auto p-4">
      <div className="my-auto p-4 w-full max-w-2xl max-h-[50vh]">
        <div className="p-4 w-full max-w-2xl bg-neutral-100 shadow-lg">
          <div className="flex flex-col items-center justify-center p-5 space-y-4">
            <h3 className="text-green-700 font-bold text-3xl">Recipe Book</h3>
            <div className="w-full flex flex-col space-y-5">
              <input
                className="p-2 border border-gray-300 rounded"
                type="text"
                placeholder="Recipe Name"
                name="name"
                value={recipe.name}
                onChange={handleSetInput}
              />
              <input
                className="p-2 border border-gray-300 rounded"
                type="text"
                placeholder="Ingredients (comma separated)"
                value={recipe.ingredients}
                name="ingredients"
                onChange={handleSetInput}
              />
              <textarea
                className="p-2 border border-gray-300 rounded"
                placeholder="Instruction"
                name="instructions"
                value={recipe.instructions}
                onChange={handleSetInput}
              />
            </div>
            <div className="w-full flex justify-between">
              <button
                className="self-start border bg-green-500 text-white p-2 px-3 rounded-lg"
                onClick={handleAddRecipe}
              >
                Add Recipe
              </button>
              {editingRecipe && (<div>
                <button
                  className="border bg-yellow-500 text-white p-2 px-3 rounded-lg"
                  onClick={handleUpdateRecipe}
                >
                  Update
                </button>
                <button
                  className="self-end border bg-gray-500 text-white p-2 px-3 rounded-lg"
                  onClick={handleCancelRecipe}
                >
                  Cancel
                </button>
              </div>)}

            </div>
            <div className="w-full bg-green-200 rounded-lg break-words">
              {
                recipes.map((recipe, index) => (
                  <div
                    className="p-4"
                    key={index}
                  >
                    <h3 className="text-2xl font-semibold mb-4">{recipe.name}</h3>
                    <p className="text-xl mb-4">
                      <strong>Ingredients-</strong>
                      {recipe.ingredients.map((ingredient, idx) => (
                        <span
                          className="text-gray-700"
                          key={idx}
                        >
                          {ingredient}
                        </span>
                      ))}
                    </p>
                    <p className="break-words rounded-lg overflow-hidden mb-4">{recipe.instructions}
                    </p>
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                      <button
                        onClick={() => handleEditingRecipe(recipe)}
                        className="bg-yellow-500 rounded px-5 text-white p-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => removeRecipe(recipe.id)}
                        className="bg-red-500 rounded px-5 text-white p-2"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              }
            </div>



          </div>
        </div>


      </div>
    </div>
  )
}

export default RecipeApp