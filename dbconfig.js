const  config = {
  server: 'localhost', // استفاده از 'server' به جای 'host'
  database: 'IWPCO5',
  user: 'sa',
  password: '123456',
  options: {
      encrypt: false,
      trustServerCertificate: true,
      enableArithAbort: true
  }
  }
  
  module.exports = config;