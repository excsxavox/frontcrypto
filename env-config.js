// Configuración para desarrollo con túneles
process.env.HOST = '0.0.0.0';
process.env.PORT = 3000;
process.env.DANGEROUSLY_DISABLE_HOST_CHECK = 'true';

console.log('🔧 Configuración de entorno para túneles:');
console.log('   HOST:', process.env.HOST);
console.log('   PORT:', process.env.PORT);
console.log('   DANGEROUSLY_DISABLE_HOST_CHECK:', process.env.DANGEROUSLY_DISABLE_HOST_CHECK); 