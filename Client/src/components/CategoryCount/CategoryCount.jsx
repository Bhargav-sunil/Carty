import "./CategoryCount.css";

const CategoryCount = ({ selectedDishes, allDishes }) => {
  const categoryCounts = {
    STARTER: 0,
    "MAIN COURSE": 0,
    DESSERT: 0,
    SIDES: 0,
  };

  selectedDishes.forEach((dishId) => {
    const dish = allDishes.find((d) => d.id === dishId);
    if (dish && categoryCounts.hasOwnProperty(dish.mealType)) {
      categoryCounts[dish.mealType]++;
    }
  });

  return (
    <div className="category-count">
      <div className="category-item">
        <div className="category-name">STARTER</div>
        <div className="category-value">{categoryCounts["STARTER"]}</div>
      </div>
      <div className="category-item">
        <div className="category-name">MAIN COURSE</div>
        <div className="category-value">{categoryCounts["MAIN COURSE"]}</div>
      </div>
      <div className="category-item">
        <div className="category-name">DESSERT</div>
        <div className="category-value">{categoryCounts["DESSERT"]}</div>
      </div>
      <div className="category-item">
        <div className="category-name">SIDES</div>
        <div className="category-value">{categoryCounts["SIDES"]}</div>
      </div>
    </div>
  );
};

export default CategoryCount;
