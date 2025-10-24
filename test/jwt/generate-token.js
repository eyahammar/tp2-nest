const jwt = require('jsonwebtoken');

const token = jwt.sign({ userId: '123' }, 'secret-key');
console.log('\nVoici votre token JWT ');
console.log('----------------------------------------');
console.log(token);
