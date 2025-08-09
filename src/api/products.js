export class TOTVSProductsClient {
  constructor(baseClient) {
    this.baseClient = baseClient;
  }

  // ========================================
  // PRODUCT MANAGEMENT APIs
  // ========================================
  
  async getProducts(params = {}) {
    return this.baseClient.get('/products', params);
  }
  
  async getProduct(id) {
    return this.baseClient.get(`/products/${id}`);
  }
  
  async createProduct(productData) {
    return this.baseClient.post('/products', productData);
  }
  
  async updateProduct(id, productData) {
    return this.baseClient.put(`/products/${id}`, productData);
  }
  
  async deleteProduct(id) {
    return this.baseClient.delete(`/products/${id}`);
  }
  
  async patchProduct(id, productData) {
    return this.baseClient.patch(`/products/${id}`, productData);
  }
  
  // Product Categories
  async getProductCategories(params = {}) {
    return this.baseClient.get('/products/categories', params);
  }
  
  async getProductCategory(id) {
    return this.baseClient.get(`/products/categories/${id}`);
  }
  
  async createProductCategory(categoryData) {
    return this.baseClient.post('/products/categories', categoryData);
  }
  
  async updateProductCategory(id, categoryData) {
    return this.baseClient.put(`/products/categories/${id}`, categoryData);
  }
  
  async deleteProductCategory(id) {
    return this.baseClient.delete(`/products/categories/${id}`);
  }
  
  // Product Variants
  async getProductVariants(productId, params = {}) {
    return this.baseClient.get(`/products/${productId}/variants`, params);
  }
  
  async getProductVariant(productId, variantId) {
    return this.baseClient.get(`/products/${productId}/variants/${variantId}`);
  }
  
  async createProductVariant(productId, variantData) {
    return this.baseClient.post(`/products/${productId}/variants`, variantData);
  }
  
  async updateProductVariant(productId, variantId, variantData) {
    return this.baseClient.put(`/products/${productId}/variants/${variantId}`, variantData);
  }
  
  async deleteProductVariant(productId, variantId) {
    return this.baseClient.delete(`/products/${productId}/variants/${variantId}`);
  }
  
  // Product Images
  async getProductImages(productId, params = {}) {
    return this.baseClient.get(`/products/${productId}/images`, params);
  }
  
  async uploadProductImage(productId, imageData) {
    return this.baseClient.post(`/products/${productId}/images`, imageData);
  }
  
  async deleteProductImage(productId, imageId) {
    return this.baseClient.delete(`/products/${productId}/images/${imageId}`);
  }
  
  // Product Pricing
  async getProductPricing(productId, params = {}) {
    return this.baseClient.get(`/products/${productId}/pricing`, params);
  }
  
  async updateProductPricing(productId, pricingData) {
    return this.baseClient.put(`/products/${productId}/pricing`, pricingData);
  }
  
  // Product Inventory
  async getProductInventory(productId, params = {}) {
    return this.baseClient.get(`/products/${productId}/inventory`, params);
  }
  
  async updateProductInventory(productId, inventoryData) {
    return this.baseClient.put(`/products/${productId}/inventory`, inventoryData);
  }
} 