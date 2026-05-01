import React from 'react';
import RecipeList from './components/RecipeList';
import Footer from './components/Footer';

const recipes = [
  {
    id: 1,
    title: 'Spaghetti Bolognese',
    ingredients: ['Spaghetti', 'Beef', 'Tomato Sauce', 'Onion', 'Garlic'],
    instructions: 'Cook pasta. Prepare beef sauce. Mix and serve hot.',
  },
  {
    id: 2,
    title: 'Chicken Curry',
    ingredients: ['Chicken', 'Curry Powder', 'Coconut Milk', 'Onion'],
    instructions: 'Cook chicken, add spices, pour coconut milk, simmer.',
  },
  {
    id: 3,
    title: 'Pancakes',
    ingredients: ['Flour', 'Eggs', 'Milk', 'Sugar', 'Butter'],
    instructions: 'Mix ingredients and fry on a pan until golden brown.',
  },
  {
    id: 4,
    title: 'Grilled Cheese Sandwich',
    ingredients: ['Bread', 'Cheese', 'Butter'],
    instructions: 'Butter bread, add cheese, grill until crispy.',
  },
  {
    id: 5,
    title: 'Beef Stir Fry',
    ingredients: ['Beef', 'Soy Sauce', 'Vegetables', 'Garlic'],
    instructions: 'Stir fry beef and vegetables with soy sauce.',
  },
  {
    id: 6,
    title: 'Vegetable Salad',
    ingredients: ['Lettuce', 'Tomatoes', 'Cucumber', 'Olive Oil'],
    instructions: 'Chop vegetables and mix with dressing.',
  },
  {
    id: 7,
    title: 'Fried Rice',
    ingredients: ['Rice', 'Eggs', 'Carrots', 'Peas', 'Soy Sauce'],
    instructions: 'Fry rice with vegetables and soy sauce.',
  },
  {
    id: 8,
    title: 'Banana Smoothie',
    ingredients: ['Bananas', 'Milk', 'Honey', 'Ice'],
    instructions: 'Blend all ingredients until smooth.',
  },
  {
    id: 9,
    title: 'Omelette',
    ingredients: ['Eggs', 'Onion', 'Tomatoes', 'Cheese'],
    instructions: 'Beat eggs and cook with fillings in a pan.',
  },
  {
    id: 10,
    title: 'Chicken Sandwich',
    ingredients: ['Chicken', 'Bread', 'Lettuce', 'Mayonnaise'],
    instructions: 'Assemble cooked chicken between bread slices.',
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      
      {/* Header */}
      <header className="bg-white shadow-md py-6 mb-8">
        <h1 className="text-4xl font-bold text-center text-green-600">
          RecipeHub 🍽️
        </h1>
        <p className="text-center text-gray-500 mt-2">
          Discover delicious recipes every day
        </p>
      </header>

      {/* Content */}
      <main className="flex-1 container mx-auto px-4">
        <RecipeList recipes={recipes} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;