export class TOTVSCustomersClient {
  constructor(baseClient) {
    this.baseClient = baseClient;
  }

  // ========================================
  // CUSTOMER MANAGEMENT APIs
  // ========================================
  
  async getCustomers(params = {}) {
    return this.baseClient.get('/customers', params);
  }
  
  async getCustomer(id) {
    return this.baseClient.get(`/customers/${id}`);
  }
  
  async createCustomer(customerData) {
    return this.baseClient.post('/customers', customerData);
  }
  
  async updateCustomer(id, customerData) {
    return this.baseClient.put(`/customers/${id}`, customerData);
  }
  
  async deleteCustomer(id) {
    return this.baseClient.delete(`/customers/${id}`);
  }
  
  async patchCustomer(id, customerData) {
    return this.baseClient.patch(`/customers/${id}`, customerData);
  }
  
  async getCustomerOrders(customerId, params = {}) {
    return this.baseClient.get(`/customers/${customerId}/orders`, params);
  }
  
  async getCustomerInvoices(customerId, params = {}) {
    return this.baseClient.get(`/customers/${customerId}/invoices`, params);
  }
  
  async getCustomerHistory(customerId, params = {}) {
    return this.baseClient.get(`/customers/${customerId}/history`, params);
  }
} 