export const totvsResources = [
  // Customer Resources
  {
    name: 'customer_schema',
    description: 'JSON schema for TOTVS customer entities',
    uri: 'totvs://schema/customers',
    async read(uri, apiClient) {
      try {
        const schema = await apiClient.getSchema('customers');
        return {
          schema,
          description: 'TOTVS Customer Schema',
          examples: [
            {
              name: 'Basic Customer',
              data: {
                id: 'CUST001',
                name: 'John Doe',
                email: 'john.doe@example.com',
                phone: '+55 11 99999-9999',
                status: 'active',
                created_at: '2024-01-01T00:00:00Z'
              }
            }
          ]
        };
      } catch (error) {
        return {
          error: 'Failed to load customer schema',
          message: error.message
        };
      }
    }
  },

  {
    name: 'customer_metadata',
    description: 'Metadata information for TOTVS customer entities',
    uri: 'totvs://metadata/customers',
    async read(uri, apiClient) {
      try {
        const metadata = await apiClient.getMetadata('customers');
        return {
          metadata,
          description: 'TOTVS Customer Metadata',
          fields: metadata.fields || [],
          validations: metadata.validations || [],
          business_rules: metadata.business_rules || []
        };
      } catch (error) {
        return {
          error: 'Failed to load customer metadata',
          message: error.message
        };
      }
    }
  },

  // Product Resources
  {
    name: 'product_schema',
    description: 'JSON schema for TOTVS product entities',
    uri: 'totvs://schema/products',
    async read(uri, apiClient) {
      try {
        const schema = await apiClient.getSchema('products');
        return {
          schema,
          description: 'TOTVS Product Schema',
          examples: [
            {
              name: 'Basic Product',
              data: {
                id: 'PROD001',
                name: 'Sample Product',
                sku: 'SAMPLE-001',
                price: 99.99,
                category: 'electronics',
                description: 'A sample product description',
                status: 'active'
              }
            }
          ]
        };
      } catch (error) {
        return {
          error: 'Failed to load product schema',
          message: error.message
        };
      }
    }
  },

  {
    name: 'product_metadata',
    description: 'Metadata information for TOTVS product entities',
    uri: 'totvs://metadata/products',
    async read(uri, apiClient) {
      try {
        const metadata = await apiClient.getMetadata('products');
        return {
          metadata,
          description: 'TOTVS Product Metadata',
          fields: metadata.fields || [],
          validations: metadata.validations || [],
          business_rules: metadata.business_rules || []
        };
      } catch (error) {
        return {
          error: 'Failed to load product metadata',
          message: error.message
        };
      }
    }
  },

  // Order Resources
  {
    name: 'order_schema',
    description: 'JSON schema for TOTVS order entities',
    uri: 'totvs://schema/orders',
    async read(uri, apiClient) {
      try {
        const schema = await apiClient.getSchema('orders');
        return {
          schema,
          description: 'TOTVS Order Schema',
          examples: [
            {
              name: 'Basic Order',
              data: {
                id: 'ORD001',
                customer_id: 'CUST001',
                status: 'pending',
                total_amount: 199.98,
                items: [
                  {
                    product_id: 'PROD001',
                    quantity: 2,
                    unit_price: 99.99,
                    total_price: 199.98
                  }
                ],
                created_at: '2024-01-01T00:00:00Z'
              }
            }
          ]
        };
      } catch (error) {
        return {
          error: 'Failed to load order schema',
          message: error.message
        };
      }
    }
  },

  {
    name: 'order_metadata',
    description: 'Metadata information for TOTVS order entities',
    uri: 'totvs://metadata/orders',
    async read(uri, apiClient) {
      try {
        const metadata = await apiClient.getMetadata('orders');
        return {
          metadata,
          description: 'TOTVS Order Metadata',
          fields: metadata.fields || [],
          validations: metadata.validations || [],
          business_rules: metadata.business_rules || []
        };
      } catch (error) {
        return {
          error: 'Failed to load order metadata',
          message: error.message
        };
      }
    }
  },

  // Invoice Resources
  {
    name: 'invoice_schema',
    description: 'JSON schema for TOTVS invoice entities',
    uri: 'totvs://schema/invoices',
    async read(uri, apiClient) {
      try {
        const schema = await apiClient.getSchema('invoices');
        return {
          schema,
          description: 'TOTVS Invoice Schema',
          examples: [
            {
              name: 'Basic Invoice',
              data: {
                id: 'INV001',
                order_id: 'ORD001',
                customer_id: 'CUST001',
                invoice_number: 'INV-2024-001',
                status: 'issued',
                total_amount: 199.98,
                tax_amount: 19.99,
                issued_date: '2024-01-01T00:00:00Z'
              }
            }
          ]
        };
      } catch (error) {
        return {
          error: 'Failed to load invoice schema',
          message: error.message
        };
      }
    }
  },

  {
    name: 'invoice_metadata',
    description: 'Metadata information for TOTVS invoice entities',
    uri: 'totvs://metadata/invoices',
    async read(uri, apiClient) {
      try {
        const metadata = await apiClient.getMetadata('invoices');
        return {
          metadata,
          description: 'TOTVS Invoice Metadata',
          fields: metadata.fields || [],
          validations: metadata.validations || [],
          business_rules: metadata.business_rules || []
        };
      } catch (error) {
        return {
          error: 'Failed to load invoice metadata',
          message: error.message
        };
      }
    }
  },

  // API Documentation Resources
  {
    name: 'api_documentation',
    description: 'TOTVS API documentation and reference',
    uri: 'totvs://docs/api',
    async read(uri, apiClient) {
      return {
        title: 'TOTVS API Documentation',
        version: '1.0.0',
        base_url: 'https://api.totvs.com.br',
        authentication: {
          type: 'OAuth 2.0',
          grant_type: 'password',
          endpoints: {
            token: '/oauth/token'
          }
        },
        entities: [
          {
            name: 'customers',
            endpoints: [
              'GET /customers',
              'GET /customers/{id}',
              'POST /customers',
              'PUT /customers/{id}',
              'DELETE /customers/{id}'
            ]
          },
          {
            name: 'products',
            endpoints: [
              'GET /products',
              'GET /products/{id}',
              'POST /products',
              'PUT /products/{id}',
              'DELETE /products/{id}'
            ]
          },
          {
            name: 'orders',
            endpoints: [
              'GET /orders',
              'GET /orders/{id}',
              'POST /orders',
              'PUT /orders/{id}',
              'DELETE /orders/{id}'
            ]
          },
          {
            name: 'invoices',
            endpoints: [
              'GET /invoices',
              'GET /invoices/{id}',
              'POST /invoices',
              'PUT /invoices/{id}',
              'DELETE /invoices/{id}'
            ]
          }
        ],
        utility_endpoints: [
          'GET /search',
          'GET /metadata/{entity_type}',
          'GET /schema/{entity_type}',
          'POST /validate/{entity_type}',
          'GET /export/{entity_type}',
          'POST /import/{entity_type}',
          'GET /reports/{report_id}',
          'POST /reports/{report_id}/generate',
          'GET /analytics/{entity_type}'
        ]
      };
    }
  },

  // Business Rules Resources
  {
    name: 'business_rules',
    description: 'TOTVS business rules and validation logic',
    uri: 'totvs://rules/business',
    async read(uri, apiClient) {
      return {
        title: 'TOTVS Business Rules',
        description: 'Business rules and validation logic for TOTVS entities',
        rules: {
          customers: [
            {
              rule: 'CUSTOMER_NAME_REQUIRED',
              description: 'Customer name is mandatory',
              validation: 'name must not be null or empty',
              severity: 'error'
            },
            {
              rule: 'CUSTOMER_EMAIL_UNIQUE',
              description: 'Customer email must be unique',
              validation: 'email must not exist in the system',
              severity: 'error'
            },
            {
              rule: 'CUSTOMER_EMAIL_FORMAT',
              description: 'Customer email must be valid format',
              validation: 'email must match email regex pattern',
              severity: 'error'
            }
          ],
          products: [
            {
              rule: 'PRODUCT_SKU_UNIQUE',
              description: 'Product SKU must be unique',
              validation: 'sku must not exist in the system',
              severity: 'error'
            },
            {
              rule: 'PRODUCT_PRICE_POSITIVE',
              description: 'Product price must be positive',
              validation: 'price must be greater than 0',
              severity: 'error'
            },
            {
              rule: 'PRODUCT_NAME_REQUIRED',
              description: 'Product name is mandatory',
              validation: 'name must not be null or empty',
              severity: 'error'
            }
          ],
          orders: [
            {
              rule: 'ORDER_CUSTOMER_EXISTS',
              description: 'Order must reference existing customer',
              validation: 'customer_id must exist in customers table',
              severity: 'error'
            },
            {
              rule: 'ORDER_ITEMS_REQUIRED',
              description: 'Order must have at least one item',
              validation: 'items array must not be empty',
              severity: 'error'
            },
            {
              rule: 'ORDER_TOTAL_CALCULATION',
              description: 'Order total must match sum of items',
              validation: 'total_amount must equal sum of item totals',
              severity: 'error'
            }
          ]
        }
      };
    }
  },

  // Data Models Resources
  {
    name: 'data_models',
    description: 'TOTVS data models and relationships',
    uri: 'totvs://models/data',
    async read(uri, apiClient) {
      return {
        title: 'TOTVS Data Models',
        description: 'Data models and entity relationships for TOTVS system',
        entities: {
          customer: {
            table: 'customers',
            primary_key: 'id',
            fields: [
              { name: 'id', type: 'string', required: true, unique: true },
              { name: 'name', type: 'string', required: true },
              { name: 'email', type: 'string', required: true, unique: true },
              { name: 'phone', type: 'string', required: false },
              { name: 'address', type: 'json', required: false },
              { name: 'status', type: 'string', required: false, default: 'active' },
              { name: 'created_at', type: 'timestamp', required: true },
              { name: 'updated_at', type: 'timestamp', required: true }
            ],
            relationships: [
              { type: 'one_to_many', target: 'orders', foreign_key: 'customer_id' },
              { type: 'one_to_many', target: 'invoices', foreign_key: 'customer_id' }
            ]
          },
          product: {
            table: 'products',
            primary_key: 'id',
            fields: [
              { name: 'id', type: 'string', required: true, unique: true },
              { name: 'name', type: 'string', required: true },
              { name: 'sku', type: 'string', required: true, unique: true },
              { name: 'price', type: 'decimal', required: true },
              { name: 'category', type: 'string', required: false },
              { name: 'description', type: 'text', required: false },
              { name: 'status', type: 'string', required: false, default: 'active' },
              { name: 'created_at', type: 'timestamp', required: true },
              { name: 'updated_at', type: 'timestamp', required: true }
            ],
            relationships: [
              { type: 'one_to_many', target: 'order_items', foreign_key: 'product_id' }
            ]
          },
          order: {
            table: 'orders',
            primary_key: 'id',
            fields: [
              { name: 'id', type: 'string', required: true, unique: true },
              { name: 'customer_id', type: 'string', required: true },
              { name: 'status', type: 'string', required: true, default: 'pending' },
              { name: 'total_amount', type: 'decimal', required: true },
              { name: 'notes', type: 'text', required: false },
              { name: 'created_at', type: 'timestamp', required: true },
              { name: 'updated_at', type: 'timestamp', required: true }
            ],
            relationships: [
              { type: 'many_to_one', target: 'customers', foreign_key: 'customer_id' },
              { type: 'one_to_many', target: 'order_items', foreign_key: 'order_id' },
              { type: 'one_to_many', target: 'invoices', foreign_key: 'order_id' }
            ]
          },
          invoice: {
            table: 'invoices',
            primary_key: 'id',
            fields: [
              { name: 'id', type: 'string', required: true, unique: true },
              { name: 'order_id', type: 'string', required: true },
              { name: 'customer_id', type: 'string', required: true },
              { name: 'invoice_number', type: 'string', required: true, unique: true },
              { name: 'status', type: 'string', required: true, default: 'draft' },
              { name: 'total_amount', type: 'decimal', required: true },
              { name: 'tax_amount', type: 'decimal', required: true },
              { name: 'issued_date', type: 'timestamp', required: true },
              { name: 'due_date', type: 'timestamp', required: false },
              { name: 'created_at', type: 'timestamp', required: true },
              { name: 'updated_at', type: 'timestamp', required: true }
            ],
            relationships: [
              { type: 'many_to_one', target: 'orders', foreign_key: 'order_id' },
              { type: 'many_to_one', target: 'customers', foreign_key: 'customer_id' }
            ]
          }
        }
      };
    }
  }
]; 