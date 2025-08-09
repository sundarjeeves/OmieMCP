export class TOTVSFinancialClient {
  constructor(baseClient) {
    this.baseClient = baseClient;
  }

  // ========================================
  // FINANCIAL MANAGEMENT APIs
  // ========================================
  
  // Accounts & Chart of Accounts
  async getChartOfAccounts(params = {}) {
    return this.baseClient.get('/financial/chart-of-accounts', params);
  }
  
  async getAccount(id) {
    return this.baseClient.get(`/financial/accounts/${id}`);
  }
  
  async createAccount(accountData) {
    return this.baseClient.post('/financial/accounts', accountData);
  }
  
  async updateAccount(id, accountData) {
    return this.baseClient.put(`/financial/accounts/${id}`, accountData);
  }
  
  async deleteAccount(id) {
    return this.baseClient.delete(`/financial/accounts/${id}`);
  }
  
  // General Ledger
  async getGeneralLedger(params = {}) {
    return this.baseClient.get('/financial/general-ledger', params);
  }
  
  async getGeneralLedgerEntry(id) {
    return this.baseClient.get(`/financial/general-ledger/${id}`);
  }
  
  async createGeneralLedgerEntry(entryData) {
    return this.baseClient.post('/financial/general-ledger', entryData);
  }
  
  async updateGeneralLedgerEntry(id, entryData) {
    return this.baseClient.put(`/financial/general-ledger/${id}`, entryData);
  }
  
  async deleteGeneralLedgerEntry(id) {
    return this.baseClient.delete(`/financial/general-ledger/${id}`);
  }
  
  // Journal Entries
  async getJournalEntries(params = {}) {
    return this.baseClient.get('/financial/journal-entries', params);
  }
  
  async getJournalEntry(id) {
    return this.baseClient.get(`/financial/journal-entries/${id}`);
  }
  
  async createJournalEntry(entryData) {
    return this.baseClient.post('/financial/journal-entries', entryData);
  }
  
  async updateJournalEntry(id, entryData) {
    return this.baseClient.put(`/financial/journal-entries/${id}`, entryData);
  }
  
  async deleteJournalEntry(id) {
    return this.baseClient.delete(`/financial/journal-entries/${id}`);
  }
  
  async postJournalEntry(id) {
    return this.baseClient.post(`/financial/journal-entries/${id}/post`);
  }
  
  // Accounts Payable
  async getAccountsPayable(params = {}) {
    return this.baseClient.get('/financial/accounts-payable', params);
  }
  
  async getAccountsPayableEntry(id) {
    return this.baseClient.get(`/financial/accounts-payable/${id}`);
  }
  
  async createAccountsPayableEntry(entryData) {
    return this.baseClient.post('/financial/accounts-payable', entryData);
  }
  
  async updateAccountsPayableEntry(id, entryData) {
    return this.baseClient.put(`/financial/accounts-payable/${id}`, entryData);
  }
  
  async deleteAccountsPayableEntry(id) {
    return this.baseClient.delete(`/financial/accounts-payable/${id}`);
  }
  
  // Accounts Receivable
  async getAccountsReceivable(params = {}) {
    return this.baseClient.get('/financial/accounts-receivable', params);
  }
  
  async getAccountsReceivableEntry(id) {
    return this.baseClient.get(`/financial/accounts-receivable/${id}`);
  }
  
  async createAccountsReceivableEntry(entryData) {
    return this.baseClient.post('/financial/accounts-receivable', entryData);
  }
  
  async updateAccountsReceivableEntry(id, entryData) {
    return this.baseClient.put(`/financial/accounts-receivable/${id}`, entryData);
  }
  
  async deleteAccountsReceivableEntry(id) {
    return this.baseClient.delete(`/financial/accounts-receivable/${id}`);
  }
  
  // Cash Management
  async getCashAccounts(params = {}) {
    return this.baseClient.get('/financial/cash-accounts', params);
  }
  
  async getCashAccount(id) {
    return this.baseClient.get(`/financial/cash-accounts/${id}`);
  }
  
  async createCashAccount(accountData) {
    return this.baseClient.post('/financial/cash-accounts', accountData);
  }
  
  async updateCashAccount(id, accountData) {
    return this.baseClient.put(`/financial/cash-accounts/${id}`, accountData);
  }
  
  async deleteCashAccount(id) {
    return this.baseClient.delete(`/financial/cash-accounts/${id}`);
  }
  
  // Bank Reconciliation
  async getBankReconciliations(params = {}) {
    return this.baseClient.get('/financial/bank-reconciliations', params);
  }
  
  async getBankReconciliation(id) {
    return this.baseClient.get(`/financial/bank-reconciliations/${id}`);
  }
  
  async createBankReconciliation(reconciliationData) {
    return this.baseClient.post('/financial/bank-reconciliations', reconciliationData);
  }
  
  async updateBankReconciliation(id, reconciliationData) {
    return this.baseClient.put(`/financial/bank-reconciliations/${id}`, reconciliationData);
  }
  
  async deleteBankReconciliation(id) {
    return this.baseClient.delete(`/financial/bank-reconciliations/${id}`);
  }
  
  // Financial Reports
  async getBalanceSheet(params = {}) {
    return this.baseClient.get('/financial/reports/balance-sheet', params);
  }
  
  async getIncomeStatement(params = {}) {
    return this.baseClient.get('/financial/reports/income-statement', params);
  }
  
  async getCashFlowStatement(params = {}) {
    return this.baseClient.get('/financial/reports/cash-flow', params);
  }
  
  async getTrialBalance(params = {}) {
    return this.baseClient.get('/financial/reports/trial-balance', params);
  }
  
  // Tax Management
  async getTaxCodes(params = {}) {
    return this.baseClient.get('/financial/tax-codes', params);
  }
  
  async getTaxCode(id) {
    return this.baseClient.get(`/financial/tax-codes/${id}`);
  }
  
  async createTaxCode(taxData) {
    return this.baseClient.post('/financial/tax-codes', taxData);
  }
  
  async updateTaxCode(id, taxData) {
    return this.baseClient.put(`/financial/tax-codes/${id}`, taxData);
  }
  
  async deleteTaxCode(id) {
    return this.baseClient.delete(`/financial/tax-codes/${id}`);
  }
} 