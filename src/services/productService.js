import slides from '../data/slides.js';

// Initialize products in localStorage if not exists
const initializeProducts = () => {
  const storedProducts = localStorage.getItem('products');
  if (!storedProducts || storedProducts === 'null' || storedProducts === 'undefined') {
    localStorage.setItem('products', JSON.stringify(slides));
    return slides;
  }
  try {
    const parsed = JSON.parse(storedProducts);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem('products', JSON.stringify(slides));
      return slides;
    }
    return parsed;
  } catch (error) {
    console.error('Error parsing products from localStorage:', error);
    localStorage.setItem('products', JSON.stringify(slides));
    return slides;
  }
};

// Get all products
export const getProducts = () => {
  return initializeProducts();
};

// Get product by ID
export const getProductById = (id) => {
  const products = getProducts();
  return products.find(product => product.id === parseInt(id));
};

// Add new product
export const addProduct = (productData) => {
  const products = getProducts();
  const newProduct = {
    ...productData,
    id: Math.max(...products.map(p => p.id)) + 1,
    inStock: true,
    rating: 0,
    reviews: 0
  };
  
  const updatedProducts = [...products, newProduct];
  localStorage.setItem('products', JSON.stringify(updatedProducts));
  return newProduct;
};

// Update product
export const updateProduct = (id, productData) => {
  const products = getProducts();
  const updatedProducts = products.map(product => 
    product.id === parseInt(id) ? { ...product, ...productData } : product
  );
  localStorage.setItem('products', JSON.stringify(updatedProducts));
  return updatedProducts.find(product => product.id === parseInt(id));
};

// Delete product
export const deleteProduct = (id) => {
  const products = getProducts();
  const updatedProducts = products.filter(product => product.id !== parseInt(id));
  localStorage.setItem('products', JSON.stringify(updatedProducts));
  return true;
};

// Search products
export const searchProducts = (query) => {
  const products = getProducts();
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
}; 