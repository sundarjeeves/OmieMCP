export class TOTVSHealthClient {
  constructor(baseClient) {
    this.baseClient = baseClient;
  }

  // ========================================
  // HEALTH ENDPOINTS
  // ========================================
  
  async getHealthStatus() {
    return this.baseClient.get('/health');
  }
  
  async getHealthDetailed() {
    return this.baseClient.get('/health/detailed');
  }
  
  async getHealthMetrics() {
    return this.baseClient.get('/health/metrics');
  }
  
  async getSystemHealth() {
    return this.baseClient.get('/system/health');
  }
} 