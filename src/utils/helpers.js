import { config } from '../config/config.js';

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate Brazilian phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid Brazilian phone format
 */
export function isValidBrazilianPhone(phone) {
  // Brazilian phone format: +55 XX XXXXX-XXXX or variations
  const phoneRegex = /^(\+55\s?)?(\(?\d{2}\)?\s?)?(\d{4,5}-?\d{4})$/;
  return phoneRegex.test(phone);
}

/**
 * Format Brazilian phone number
 * @param {string} phone - Phone number to format
 * @returns {string} - Formatted phone number
 */
export function formatBrazilianPhone(phone) {
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '');
  
  if (digits.length === 11) {
    // +55 11 99999-9999
    return `+55 ${digits.slice(0, 2)} ${digits.slice(2, 7)}-${digits.slice(7)}`;
  } else if (digits.length === 10) {
    // +55 11 9999-9999
    return `+55 ${digits.slice(0, 2)} ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  
  return phone; // Return original if can't format
}

/**
 * Validate required fields in an object
 * @param {Object} data - Data object to validate
 * @param {Array} requiredFields - Array of required field names
 * @returns {Object} - Validation result with isValid and errors
 */
export function validateRequiredFields(data, requiredFields) {
  const errors = [];
  
  requiredFields.forEach(field => {
    if (!data[field] || (typeof data[field] === 'string' && data[field].trim() === '')) {
      errors.push(`Field '${field}' is required`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Sanitize input data
 * @param {Object} data - Data to sanitize
 * @returns {Object} - Sanitized data
 */
export function sanitizeInput(data) {
  const sanitized = {};
  
  Object.keys(data).forEach(key => {
    if (typeof data[key] === 'string') {
      sanitized[key] = data[key].trim();
    } else {
      sanitized[key] = data[key];
    }
  });
  
  return sanitized;
}

/**
 * Generate a unique ID
 * @param {string} prefix - Prefix for the ID
 * @returns {string} - Unique ID
 */
export function generateId(prefix = 'ID') {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  return `${prefix}_${timestamp}_${random}`.toUpperCase();
}

/**
 * Format currency value
 * @param {number} value - Numeric value to format
 * @param {string} currency - Currency code (default: BRL)
 * @returns {string} - Formatted currency string
 */
export function formatCurrency(value, currency = 'BRL') {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: currency
  }).format(value);
}

/**
 * Format date to Brazilian format
 * @param {string|Date} date - Date to format
 * @returns {string} - Formatted date string
 */
export function formatDate(date) {
  const dateObj = new Date(date);
  return dateObj.toLocaleDateString('pt-BR');
}

/**
 * Format datetime to Brazilian format
 * @param {string|Date} datetime - Datetime to format
 * @returns {string} - Formatted datetime string
 */
export function formatDateTime(datetime) {
  const dateObj = new Date(datetime);
  return dateObj.toLocaleString('pt-BR');
}

/**
 * Calculate pagination parameters
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 * @returns {Object} - Pagination parameters
 */
export function calculatePagination(page = 1, limit = 50) {
  const offset = (page - 1) * limit;
  const maxLimit = Math.min(limit, 1000); // Maximum limit
  
  return {
    page: Math.max(1, page),
    limit: maxLimit,
    offset: Math.max(0, offset)
  };
}

/**
 * Build query parameters for API calls
 * @param {Object} params - Parameters object
 * @returns {Object} - Cleaned parameters object
 */
export function buildQueryParams(params) {
  const cleanParams = {};
  
  Object.keys(params).forEach(key => {
    const value = params[key];
    if (value !== null && value !== undefined && value !== '') {
      cleanParams[key] = value;
    }
  });
  
  return cleanParams;
}

/**
 * Handle API errors consistently
 * @param {Error} error - Error object
 * @returns {Object} - Standardized error response
 */
export function handleApiError(error) {
  const errorResponse = {
    error: true,
    message: error.message || 'An unexpected error occurred',
    timestamp: new Date().toISOString(),
    code: error.code || 'UNKNOWN_ERROR'
  };
  
  if (error.response) {
    errorResponse.status = error.response.status;
    errorResponse.details = error.response.data;
  }
  
  if (config.server.environment === 'development') {
    errorResponse.stack = error.stack;
  }
  
  return errorResponse;
}

/**
 * Validate date range
 * @param {string} startDate - Start date
 * @param {string} endDate - End date
 * @returns {Object} - Validation result
 */
export function validateDateRange(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return {
      isValid: false,
      errors: ['Invalid date format. Use YYYY-MM-DD or ISO 8601 format.']
    };
  }
  
  if (start > end) {
    return {
      isValid: false,
      errors: ['Start date must be before or equal to end date.']
    };
  }
  
  return {
    isValid: true,
    errors: []
  };
}

/**
 * Parse relative date expressions
 * @param {string} relativeDate - Relative date expression
 * @returns {string} - ISO date string
 */
export function parseRelativeDate(relativeDate) {
  const now = new Date();
  
  switch (relativeDate.toLowerCase()) {
    case 'today':
      return now.toISOString().split('T')[0];
      
    case 'yesterday':
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      return yesterday.toISOString().split('T')[0];
      
    case 'this_week':
      const startOfWeek = new Date(now);
      startOfWeek.setDate(now.getDate() - now.getDay());
      return startOfWeek.toISOString().split('T')[0];
      
    case 'this_month':
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
      
    case 'this_year':
      return `${now.getFullYear()}-01-01`;
      
    case 'last_30_days':
      const last30Days = new Date(now);
      last30Days.setDate(now.getDate() - 30);
      return last30Days.toISOString().split('T')[0];
      
    case 'last_7_days':
      const last7Days = new Date(now);
      last7Days.setDate(now.getDate() - 7);
      return last7Days.toISOString().split('T')[0];
      
    default:
      return now.toISOString().split('T')[0];
  }
}

/**
 * Debounce function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
export function throttle(func, limit) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
} 