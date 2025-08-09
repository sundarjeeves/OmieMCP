import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // Server Configuration
  server: {
    port: process.env.PORT || 3000,
    host: process.env.HOST || 'localhost',
    environment: process.env.NODE_ENV || 'development',
    cors: {
      origin: process.env.CORS_ORIGIN || '*',
      credentials: true
    }
  },

  // TOTVS API Configuration
  totvs: {
    baseURL: process.env.TOTVS_API_BASE_URL || 'https://api.totvs.com.br',
    clientId: process.env.TOTVS_CLIENT_ID,
    clientSecret: process.env.TOTVS_CLIENT_SECRET,
    username: process.env.TOTVS_USERNAME,
    password: process.env.TOTVS_PASSWORD,
    timeout: parseInt(process.env.TOTVS_TIMEOUT) || 30000,
    retryAttempts: parseInt(process.env.TOTVS_RETRY_ATTEMPTS) || 3,
    retryDelay: parseInt(process.env.TOTVS_RETRY_DELAY) || 1000
  },

  // MCP Configuration
  mcp: {
    name: 'totvs-mcp-server',
    version: '1.0.0',
    description: 'MCP Server for TOTVS APIs',
    capabilities: {
      tools: true,
      resources: true,
      prompts: true
    }
  },

  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'combined',
    file: process.env.LOG_FILE || null
  },

  // Security Configuration
  security: {
    helmet: {
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "https:"]
        }
      }
    },
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100 // limit each IP to 100 requests per windowMs
    }
  },

  // Validation Configuration
  validation: {
    maxRequestSize: process.env.MAX_REQUEST_SIZE || '10mb',
    allowedFileTypes: ['json', 'csv', 'xlsx', 'xml'],
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024 // 10MB
  }
};

// Validate required configuration
export function validateConfig() {
  const required = [
    'totvs.clientId',
    'totvs.clientSecret',
    'totvs.username',
    'totvs.password'
  ];

  const missing = required.filter(key => {
    const value = key.split('.').reduce((obj, k) => obj?.[k], config);
    return !value;
  });

  if (missing.length > 0) {
    throw new Error(`Missing required configuration: ${missing.join(', ')}`);
  }

  return true;
}

// Get configuration for specific environment
export function getConfig(environment = process.env.NODE_ENV || 'development') {
  const baseConfig = { ...config };
  
  switch (environment) {
    case 'production':
      baseConfig.server.cors.origin = process.env.CORS_ORIGIN || 'https://yourdomain.com';
      baseConfig.logging.level = 'warn';
      baseConfig.security.helmet.contentSecurityPolicy.directives.defaultSrc = ["'self'"];
      break;
      
    case 'test':
      baseConfig.server.port = 0; // Random port for testing
      baseConfig.logging.level = 'error';
      break;
      
    case 'development':
    default:
      baseConfig.logging.level = 'debug';
      baseConfig.server.cors.origin = '*';
      break;
  }
  
  return baseConfig;
}

export default config; 