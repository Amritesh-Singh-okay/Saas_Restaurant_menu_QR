// Preview only. The restaurant API supplies its own dishes, prices and availability.
const dishes = [
  ["Margherita Pizza", "Pizza", 349, "Fresh mozzarella, tomato and basil on a blistered crust."],
  ["Spaghetti Pomodoro", "Pasta", 279, "Cherry tomatoes, garlic, fresh basil and grated Parmesan."],
  ["Classic Cheeseburger", "Burgers", 249, "A grilled patty with melted cheddar, lettuce and house sauce."],
  ["Fresh Lemonade", "Drinks", 99, "Freshly squeezed lemons, crushed ice and garden mint."],
  ["Grilled Sandwich", "Sides", 159, "Toasted sourdough with cheese, tomato and crisp greens."],
  ["Golden Fries", "Sides", 129, "Crisp potato fries tossed in rosemary and sea salt."],
  ["Cappuccino", "Drinks", 149, "A double shot of espresso with silky steamed milk."],
  ["Chocolate Cake", "Desserts", 179, "Dark cocoa sponge layered with rich chocolate ganache.", false],
  ["Garden Salad", "Sides", 169, "Crunchy greens, cucumber and feta in a lemon dressing."],
  ["Basil & Tomato Pizza", "Pizza", 329, "Roasted tomatoes, basil pesto and extra virgin olive oil."],
  ["Masala Pasta", "Pasta", 259, "Spaghetti tossed in a spiced tomato and chilli sauce."],
  ["Double Cheeseburger", "Burgers", 299, "Two grilled patties with cheddar, pickles and mustard."],
];

export default dishes.map(([name, category, price, description, isAvailable = true], index) => ({
  _id: "demo-" + index, name, category, price, description, isAvailable,
}));
