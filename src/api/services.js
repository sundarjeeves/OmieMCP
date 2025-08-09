export class TOTVSServicesClient {
  constructor(baseClient) {
    this.baseClient = baseClient;
  }

  // ========================================
  // SERVICES ENDPOINTS
  // ========================================
  
  async getServices() {
    return this.baseClient.get('/services');
  }
  
  async getServiceStatus(serviceName) {
    return this.baseClient.get(`/services/${serviceName}/status`);
  }
  
  async getServiceHealth(serviceName) {
    return this.baseClient.get(`/services/${serviceName}/health`);
  }
  
  async getServiceMetrics(serviceName) {
    return this.baseClient.get(`/services/${serviceName}/metrics`);
  }
  
  async getServiceLogs(serviceName, params = {}) {
    return this.baseClient.get(`/services/${serviceName}/logs`, params);
  }
} 