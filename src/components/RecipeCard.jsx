import React, { useState } from 'react';

function RecipeCard({ recipe }) {
  const [likes, setLikes] = useState(0);

  function handleLike() {
    setLikes(likes + 1);
  }

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 flex flex-col justify-between">
      
      {/* Title */}
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {recipe.title}
      </h2>

      {/* Ingredients */}
      <div>
        <h3 className="text-sm font-semibold text-gray-600 mb-1">
          Ingredients:
        </h3>
        <ul className="list-disc list-inside text-gray-600 text-sm">
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </div>

      {/* Instructions */}
      <p className="text-sm text-gray-700 mt-3">
        <span className="font-semibold">Instructions:</span>{' '}
        {recipe.instructions}
      </p>

      {/* Button + Likes */}
      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={handleLike}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-lg text-sm transition"
        >
          Like ❤️
        </button>

        <span className="text-sm text-gray-600">
          Likes: <span className="font-bold">{likes}</span>
        </span>
      </div>
    </div>
  );
}

export default RecipeCard;