import DishCard from "../DishCard/DishCard";
import "./DishList.css";

const DishList = ({
  dishes,
  selectedDishes,
  onAddDish,
  onRemoveDish,
  onViewIngredients,
}) => {
  if (dishes.length === 0) {
    return (
      <div className="dish-list empty">
        <p>No dishes found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="dish-list">
      <h2>Menu Items</h2>
      <div className="dishes-grid">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            isSelected={selectedDishes.includes(dish.id)}
            onAddDish={onAddDish}
            onRemoveDish={onRemoveDish}
            onViewIngredients={onViewIngredients}
          />
        ))}
      </div>
    </div>
  );
};

export default DishList;
