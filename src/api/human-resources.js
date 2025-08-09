export class TOTVSHumanResourcesClient {
  constructor(baseClient) {
    this.baseClient = baseClient;
  }

  // ========================================
  // HUMAN RESOURCES APIs
  // ========================================
  
  // Employee Management
  async getEmployees(params = {}) {
    return this.baseClient.get('/hr/employees', params);
  }
  
  async getEmployee(id) {
    return this.baseClient.get(`/hr/employees/${id}`);
  }
  
  async createEmployee(employeeData) {
    return this.baseClient.post('/hr/employees', employeeData);
  }
  
  async updateEmployee(id, employeeData) {
    return this.baseClient.put(`/hr/employees/${id}`, employeeData);
  }
  
  async deleteEmployee(id) {
    return this.baseClient.delete(`/hr/employees/${id}`);
  }
  
  async patchEmployee(id, employeeData) {
    return this.baseClient.patch(`/hr/employees/${id}`, employeeData);
  }
  
  // Employee Profile & Documents
  async getEmployeeProfile(employeeId) {
    return this.baseClient.get(`/hr/employees/${employeeId}/profile`);
  }
  
  async updateEmployeeProfile(employeeId, profileData) {
    return this.baseClient.put(`/hr/employees/${employeeId}/profile`, profileData);
  }
  
  async getEmployeeDocuments(employeeId, params = {}) {
    return this.baseClient.get(`/hr/employees/${employeeId}/documents`, params);
  }
  
  async uploadEmployeeDocument(employeeId, documentData) {
    return this.baseClient.post(`/hr/employees/${employeeId}/documents`, documentData);
  }
  
  async deleteEmployeeDocument(employeeId, documentId) {
    return this.baseClient.delete(`/hr/employees/${employeeId}/documents/${documentId}`);
  }
  
  // Department & Organization
  async getDepartments(params = {}) {
    return this.baseClient.get('/hr/departments', params);
  }
  
  async getDepartment(id) {
    return this.baseClient.get(`/hr/departments/${id}`);
  }
  
  async createDepartment(departmentData) {
    return this.baseClient.post('/hr/departments', departmentData);
  }
  
  async updateDepartment(id, departmentData) {
    return this.baseClient.put(`/hr/departments/${id}`, departmentData);
  }
  
  async deleteDepartment(id) {
    return this.baseClient.delete(`/hr/departments/${id}`);
  }
  
  async getDepartmentEmployees(departmentId, params = {}) {
    return this.baseClient.get(`/hr/departments/${departmentId}/employees`, params);
  }
  
  // Position & Job Management
  async getPositions(params = {}) {
    return this.baseClient.get('/hr/positions', params);
  }
  
  async getPosition(id) {
    return this.baseClient.get(`/hr/positions/${id}`);
  }
  
  async createPosition(positionData) {
    return this.baseClient.post('/hr/positions', positionData);
  }
  
  async updatePosition(id, positionData) {
    return this.baseClient.put(`/hr/positions/${id}`, positionData);
  }
  
  async deletePosition(id) {
    return this.baseClient.delete(`/hr/positions/${id}`);
  }
  
  // Attendance & Time Tracking
  async getEmployeeAttendance(employeeId, params = {}) {
    return this.baseClient.get(`/hr/employees/${employeeId}/attendance`, params);
  }
  
  async recordTimeEntry(employeeId, timeData) {
    return this.baseClient.post(`/hr/employees/${employeeId}/attendance/entry`, timeData);
  }
  
  async recordTimeExit(employeeId, timeData) {
    return this.baseClient.post(`/hr/employees/${employeeId}/attendance/exit`, timeData);
  }
  
  async getAttendanceReport(params = {}) {
    return this.baseClient.get('/hr/attendance/report', params);
  }
  
  // Leave Management
  async getLeaveRequests(params = {}) {
    return this.baseClient.get('/hr/leave-requests', params);
  }
  
  async getLeaveRequest(id) {
    return this.baseClient.get(`/hr/leave-requests/${id}`);
  }
  
  async createLeaveRequest(leaveData) {
    return this.baseClient.post('/hr/leave-requests', leaveData);
  }
  
  async updateLeaveRequest(id, leaveData) {
    return this.baseClient.put(`/hr/leave-requests/${id}`, leaveData);
  }
  
  async approveLeaveRequest(id, approvalData) {
    return this.baseClient.post(`/hr/leave-requests/${id}/approve`, approvalData);
  }
  
  async rejectLeaveRequest(id, rejectionData) {
    return this.baseClient.post(`/hr/leave-requests/${id}/reject`, rejectionData);
  }
  
  // Payroll & Compensation
  async getPayrollData(employeeId, params = {}) {
    return this.baseClient.get(`/hr/employees/${employeeId}/payroll`, params);
  }
  
  async getPayrollReport(params = {}) {
    return this.baseClient.get('/hr/payroll/report', params);
  }
  
  async getSalaryStructure(params = {}) {
    return this.baseClient.get('/hr/salary-structure', params);
  }
  
  async updateSalaryStructure(id, salaryData) {
    return this.baseClient.put(`/hr/salary-structure/${id}`, salaryData);
  }
  
  // Performance & Evaluation
  async getPerformanceReviews(employeeId, params = {}) {
    return this.baseClient.get(`/hr/employees/${employeeId}/performance`, params);
  }
  
  async createPerformanceReview(employeeId, reviewData) {
    return this.baseClient.post(`/hr/employees/${employeeId}/performance`, reviewData);
  }
  
  async updatePerformanceReview(employeeId, reviewId, reviewData) {
    return this.baseClient.put(`/hr/employees/${employeeId}/performance/${reviewId}`, reviewData);
  }
  
  async getPerformanceMetrics(params = {}) {
    return this.baseClient.get('/hr/performance/metrics', params);
  }
  
  // Training & Development
  async getTrainingPrograms(params = {}) {
    return this.baseClient.get('/hr/training/programs', params);
  }
  
  async getTrainingProgram(id) {
    return this.baseClient.get(`/hr/training/programs/${id}`);
  }
  
  async createTrainingProgram(programData) {
    return this.baseClient.post('/hr/training/programs', programData);
  }
  
  async updateTrainingProgram(id, programData) {
    return this.baseClient.put(`/hr/training/programs/${id}`, programData);
  }
  
  async deleteTrainingProgram(id) {
    return this.baseClient.delete(`/hr/training/programs/${id}`);
  }
  
  async enrollEmployeeInTraining(employeeId, programId, enrollmentData) {
    return this.baseClient.post(`/hr/employees/${employeeId}/training/${programId}/enroll`, enrollmentData);
  }
  
  async getEmployeeTrainingHistory(employeeId, params = {}) {
    return this.baseClient.get(`/hr/employees/${employeeId}/training/history`, params);
  }
  
  // Recruitment & Hiring
  async getJobOpenings(params = {}) {
    return this.baseClient.get('/hr/recruitment/jobs', params);
  }
  
  async getJobOpening(id) {
    return this.baseClient.get(`/hr/recruitment/jobs/${id}`);
  }
  
  async createJobOpening(jobData) {
    return this.baseClient.post('/hr/recruitment/jobs', jobData);
  }
  
  async updateJobOpening(id, jobData) {
    return this.baseClient.put(`/hr/recruitment/jobs/${id}`, jobData);
  }
  
  async deleteJobOpening(id) {
    return this.baseClient.delete(`/hr/recruitment/jobs/${id}`);
  }
  
  async getCandidates(jobId, params = {}) {
    return this.baseClient.get(`/hr/recruitment/jobs/${jobId}/candidates`, params);
  }
  
  async addCandidate(jobId, candidateData) {
    return this.baseClient.post(`/hr/recruitment/jobs/${jobId}/candidates`, candidateData);
  }
  
  // Benefits & Insurance
  async getBenefits(params = {}) {
    return this.baseClient.get('/hr/benefits', params);
  }
  
  async getBenefit(id) {
    return this.baseClient.get(`/hr/benefits/${id}`);
  }
  
  async createBenefit(benefitData) {
    return this.baseClient.post('/hr/benefits', benefitData);
  }
  
  async updateBenefit(id, benefitData) {
    return this.baseClient.put(`/hr/benefits/${id}`, benefitData);
  }
  
  async deleteBenefit(id) {
    return this.baseClient.delete(`/hr/benefits/${id}`);
  }
  
  async getEmployeeBenefits(employeeId, params = {}) {
    return this.baseClient.get(`/hr/employees/${employeeId}/benefits`, params);
  }
  
  async enrollEmployeeInBenefit(employeeId, benefitId, enrollmentData) {
    return this.baseClient.post(`/hr/employees/${employeeId}/benefits/${benefitId}/enroll`, enrollmentData);
  }
} 