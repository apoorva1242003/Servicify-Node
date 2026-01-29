const { getDataConnect, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'default',
  service: 'Servicify-Node',
  location: 'us-central1'
};
exports.connectorConfig = connectorConfig;

