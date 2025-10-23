const jwt = require('jsonwebtoken');

// Création d'un token JWT avec un userId
const token = jwt.sign({ userId: '123' }, 'secret-key');
console.log('\nVoici votre token JWT à utiliser dans Postman:');
console.log('----------------------------------------');
console.log(token);
console.log('----------------------------------------');
console.log('\nDans Postman, ajoutez ce header:');
console.log('auth-user: ' + token);