// Product database with at least 10 items
const products = [
    {
        id: 1,
        name: "Organic Broccoli",
        price: 3.99,
        organic: true,
        vegetarian: true,
        glutenFree: true,
        lactoseFree: true,
        diabetic: true,
        category: "Vegetables"
    },
    {
        id: 2,
        name: "Salmon Fillet",
        price: 12.99,
        organic: false,
        vegetarian: false,
        glutenFree: true,
        lactoseFree: true,
        diabetic: true,
        category: "Fish"
    },
    {
        id: 3,
        name: "Whole Wheat Bread",
        price: 4.49,
        organic: true,
        vegetarian: true,
        glutenFree: false,
        lactoseFree: true,
        diabetic: false,
        category: "Bread"
    },
    {
        id: 4,
        name: "Organic Bananas",
        price: 2.99,
        organic: true,
        vegetarian: true,
        glutenFree: true,
        lactoseFree: true,
        diabetic: false,
        category: "Fruits"
    },
    {
        id: 5,
        name: "Almond Milk",
        price: 3.49,
        organic: true,
        vegetarian: true,
        glutenFree: true,
        lactoseFree: true,
        diabetic: true,
        category: "Dairy"
    },
    {
        id: 6,
        name: "Greek Yogurt",
        price: 5.99,
        organic: false,
        vegetarian: true,
        glutenFree: true,
        lactoseFree: false,
        diabetic: true,
        category: "Dairy"
    },
    {
        id: 7,
        name: "Organic Tomatoes",
        price: 4.99,
        organic: true,
        vegetarian: true,
        glutenFree: true,
        lactoseFree: true,
        diabetic: true,
        category: "Vegetables"
    },
    {
        id: 8,
        name: "Chicken Breast",
        price: 8.99,
        organic: true,
        vegetarian: false,
        glutenFree: true,
        lactoseFree: true,
        diabetic: true,
        category: "Meat"
    },
    {
        id: 9,
        name: "Brown Rice (1kg)",
        price: 6.49,
        organic: true,
        vegetarian: true,
        glutenFree: true,
        lactoseFree: true,
        diabetic: false,
        category: "Grains"
    },
    {
        id: 10,
        name: "Organic Spinach",
        price: 3.49,
        organic: true,
        vegetarian: true,
        glutenFree: true,
        lactoseFree: true,
        diabetic: true,
        category: "Vegetables"
    },
    {
        id: 11,
        name: "Free-Range Eggs",
        price: 5.49,
        organic: true,
        vegetarian: true,
        glutenFree: true,
        lactoseFree: true,
        diabetic: true,
        category: "Dairy"
    },
    {
        id: 12,
        name: "Red Apples (1kg)",
        price: 4.99,
        organic: false,
        vegetarian: true,
        glutenFree: true,
        lactoseFree: true,
        diabetic: false,
        category: "Fruits"
    }
];

// Function to filter products based on user preferences
function filterProducts(preferences) {
    return products.filter(product => {
        // Check vegetarian requirement (AND logic)
        if (preferences.vegetarian && !product.vegetarian) {
            return false;
        }

        // Check gluten-free requirement (AND logic)
        if (preferences.glutenFree && !product.glutenFree) {
            return false;
        }

        // Check organic preference (with OR logic - any/organic/non-organic)
        if (preferences.organic === 'organic' && !product.organic) {
            return false;
        }
        if (preferences.organic === 'non-organic' && product.organic) {
            return false;
        }

        // Check diabetic requirement (AND logic)
        if (preferences.diabetic && !product.diabetic) {
            return false;
        }

        // Check lactose-free requirement (AND logic)
        if (preferences.lactoseFree && !product.lactoseFree) {
            return false;
        }

        return true;
    });
}

// Function to sort products
function sortProducts(productsArray, sortBy) {
    const sorted = [...productsArray];
    
    if (sortBy === 'price-asc') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
        sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    return sorted;
}
