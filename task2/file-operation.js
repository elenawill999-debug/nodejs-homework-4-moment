const fs = require('fs');
const dotenv = require('dotenv');

dotenv.config();

const filename = process.env.FILENAME;

fs.writeFileSync(filename, 'Hello, Node.js!');

const content = fs.readFileSync(filename, 'utf8');

console.log(content);