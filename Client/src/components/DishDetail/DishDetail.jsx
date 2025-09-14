import "./DishDetail.css";

const DishDetail = ({ dish, onClose, onAddDish, onRemoveDish, isSelected }) => {
  const handleButtonClick = () => {
    if (isSelected) {
      onRemoveDish(dish.id);
    } else {
      onAddDish(dish.id);
    }
  };

  return (
    <div className="dish-detail">
      <h2>Dish Details</h2>
      <div className="detail-content">
        <div className="detail-image">
          <img src={dish.image} alt={dish.name} />
        </div>

        <div className="detail-info">
          <h3>{dish.name}</h3>
          <p className="detail-description">{dish.description}</p>

          <div className="ingredients-list">
            <h4>Ingredients:</h4>
            <div className="ingredients-grid">
              {dish.ingredients.map((ingredient, index) => (
                <div key={index} className="ingredient-item">
                  <div className="ingredient-name">{ingredient.name}</div>
                  <div className="ingredient-quantity">
                    {ingredient.quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-actions">
            <button
              className={`action-btn ${isSelected ? "remove" : "add"}`}
              onClick={handleButtonClick}
            >
              {isSelected ? "Remove from Selection" : "Add to Selection"}
            </button>
            <button className="action-btn" onClick={onClose}>
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetail;
