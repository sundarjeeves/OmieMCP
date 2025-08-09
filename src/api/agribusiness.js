export class TOTVSAgribusinessClient {
  constructor(baseClient) {
    this.baseClient = baseClient;
  }

  // ========================================
  // AGRIBUSINESS APIs
  // ========================================
  
  // Farm Management
  async getFarms(params = {}) {
    return this.baseClient.get('/agribusiness/farms', params);
  }
  
  async getFarm(id) {
    return this.baseClient.get(`/agribusiness/farms/${id}`);
  }
  
  async createFarm(farmData) {
    return this.baseClient.post('/agribusiness/farms', farmData);
  }
  
  async updateFarm(id, farmData) {
    return this.baseClient.put(`/agribusiness/farms/${id}`, farmData);
  }
  
  async deleteFarm(id) {
    return this.baseClient.delete(`/agribusiness/farms/${id}`);
  }
  
  // Crop Management
  async getCrops(params = {}) {
    return this.baseClient.get('/agribusiness/crops', params);
  }
  
  async getCrop(id) {
    return this.baseClient.get(`/agribusiness/crops/${id}`);
  }
  
  async createCrop(cropData) {
    return this.baseClient.post('/agribusiness/crops', cropData);
  }
  
  async updateCrop(id, cropData) {
    return this.baseClient.put(`/agribusiness/crops/${id}`, cropData);
  }
  
  async deleteCrop(id) {
    return this.baseClient.delete(`/agribusiness/crops/${id}`);
  }
  
  // Livestock Management
  async getLivestock(params = {}) {
    return this.baseClient.get('/agribusiness/livestock', params);
  }
  
  async getLivestockItem(id) {
    return this.baseClient.get(`/agribusiness/livestock/${id}`);
  }
  
  async createLivestock(livestockData) {
    return this.baseClient.post('/agribusiness/livestock', livestockData);
  }
  
  async updateLivestock(id, livestockData) {
    return this.baseClient.put(`/agribusiness/livestock/${id}`, livestockData);
  }
  
  async deleteLivestock(id) {
    return this.baseClient.delete(`/agribusiness/livestock/${id}`);
  }
  
  // Equipment & Machinery
  async getEquipment(params = {}) {
    return this.baseClient.get('/agribusiness/equipment', params);
  }
  
  async getEquipmentItem(id) {
    return this.baseClient.get(`/agribusiness/equipment/${id}`);
  }
  
  async createEquipment(equipmentData) {
    return this.baseClient.post('/agribusiness/equipment', equipmentData);
  }
  
  async updateEquipment(id, equipmentData) {
    return this.baseClient.put(`/agribusiness/equipment/${id}`, equipmentData);
  }
  
  async deleteEquipment(id) {
    return this.baseClient.delete(`/agribusiness/equipment/${id}`);
  }
  
  // Weather & Climate
  async getWeatherData(location, params = {}) {
    return this.baseClient.get(`/agribusiness/weather/${location}`, params);
  }
  
  async getClimateForecast(location, params = {}) {
    return this.baseClient.get(`/agribusiness/climate/${location}/forecast`, params);
  }
  
  // Soil Management
  async getSoilData(farmId, params = {}) {
    return this.baseClient.get(`/agribusiness/soil/${farmId}`, params);
  }
  
  async updateSoilData(farmId, soilData) {
    return this.baseClient.put(`/agribusiness/soil/${farmId}`, soilData);
  }
  
  // Pest & Disease Management
  async getPestReports(params = {}) {
    return this.baseClient.get('/agribusiness/pests', params);
  }
  
  async createPestReport(pestData) {
    return this.baseClient.post('/agribusiness/pests', pestData);
  }
  
  async getDiseaseReports(params = {}) {
    return this.baseClient.get('/agribusiness/diseases', params);
  }
  
  async createDiseaseReport(diseaseData) {
    return this.baseClient.post('/agribusiness/diseases', diseaseData);
  }
  
  // Financial Management
  async getAgribusinessFinancials(params = {}) {
    return this.baseClient.get('/agribusiness/financials', params);
  }
  
  async getAgribusinessFinancial(id) {
    return this.baseClient.get(`/agribusiness/financials/${id}`);
  }
  
  async createAgribusinessFinancial(financialData) {
    return this.baseClient.post('/agribusiness/financials', financialData);
  }
  
  async updateAgribusinessFinancial(id, financialData) {
    return this.baseClient.put(`/agribusiness/financials/${id}`, financialData);
  }
} 