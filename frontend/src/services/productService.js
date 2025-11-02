import api from './api';

// Define the categories that are allowed to be displayed on the homepage
const ALLOWED_HOMEPAGE_CATEGORIES = [
    'fruits', 
    'vegetables', 
    'dairy', 
    'grains'
];

export const productService = {
    async getAllProducts() {
        const response = await api.get('/products');
        const allProducts = response.data;

        // FIX: Filter out any products whose category is NOT in the allowed list
        const featuredProducts = allProducts.filter(product => {
            // Ensure category exists and is in the allowed list (case-insensitive check)
            if (product.category) {
                return ALLOWED_HOMEPAGE_CATEGORIES.includes(product.category.toLowerCase());
            }
            return false; // Exclude products without a category field
        });

        // The Home component will now only receive products from the allowed list
        return featuredProducts;
    },

    async getProductsByCategory(category) {
        const response = await api.get(`/products/category/${category}`);
        return response.data;
    },

    async getProductById(id) {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    async searchProducts(query) {
        const response = await api.get(`/products/search?q=${query}`);
        return response.data;
    }
};