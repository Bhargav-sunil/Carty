import "./DishCard.css";

const DishCard = ({
  dish,
  isSelected,
  onAddDish,
  onRemoveDish,
  onViewIngredients,
}) => {
  const handleButtonClick = () => {
    if (isSelected) {
      onRemoveDish(dish.id);
    } else {
      onAddDish(dish.id);
    }
  };

  return (
    <div className={`dish-card ${isSelected ? "selected" : ""}`}>
      <div className="dish-image">
        <img src={dish.image} alt={dish.name} />
        <span
          className={`dish-type ${dish.type === "VEG" ? "veg" : "non-veg"}`}
        >
          {dish.type === "VEG" ? "V" : "NV"}
        </span>
      </div>

      <div className="dish-info">
        <h3 className="dish-name">{dish.name}</h3>
        <p className="dish-description">{dish.description}</p>

        <div className="dish-actions">
          <button
            className={`action-btn ${isSelected ? "remove" : "add"}`}
            onClick={handleButtonClick}
          >
            {isSelected ? "Remove" : "Add"}
          </button>

          <button
            className="action-btn ingredients"
            onClick={() => onViewIngredients(dish)}
          >
            Ingredients
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
