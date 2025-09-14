import { useState } from "react";
import Filters from "./components/Filters/Filters";
import DishList from "./components/DishList/DishList";
import DishDetail from "./components/DishDetail/DishDetail";
import CategoryCount from "./components/CategoryCount/CategoryCount";
import { dishes } from "./data/mockDishes";
import "./App.css";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("STARTER");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [detailDish, setDetailDish] = useState(null);

  // Filter dishes
  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory = dish.mealType === selectedCategory;
    const matchesSearch =
      dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVeg = !vegOnly || dish.type === "VEG";

    return matchesCategory && matchesSearch && matchesVeg;
  });

  // Handle adding
  const handleAddDish = (dishId) => {
    if (!selectedDishes.includes(dishId)) {
      setSelectedDishes([...selectedDishes, dishId]);
    }
  };

  // Handle removing
  const handleRemoveDish = (dishId) => {
    setSelectedDishes(selectedDishes.filter((id) => id !== dishId));
  };

  // Handle viewing
  const handleViewIngredients = (dish) => {
    setDetailDish(dish);
  };

  // Handle closing
  const handleCloseDetail = () => {
    setDetailDish(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Party Menu Selection</h1>
        <p>Create your perfect party menu</p>
      </header>

      <Filters
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
      />

      <CategoryCount selectedDishes={selectedDishes} allDishes={dishes} />

      {detailDish ? (
        <DishDetail
          dish={detailDish}
          onClose={handleCloseDetail}
          onAddDish={handleAddDish}
          onRemoveDish={handleRemoveDish}
          isSelected={selectedDishes.includes(detailDish.id)}
        />
      ) : (
        <DishList
          dishes={filteredDishes}
          selectedDishes={selectedDishes}
          onAddDish={handleAddDish}
          onRemoveDish={handleRemoveDish}
          onViewIngredients={handleViewIngredients}
        />
      )}
      <div className="button-div">
        <button className="bg-primary">Continue</button>
      </div>
    </div>
  );
}

export default App;
