const { faker } = require("@faker-js/faker");

const getRandomUser = () => [
  faker.string.uuid(),
  faker.internet.username(),
  faker.internet.email(),
  faker.internet.password(),
];

console.log(getRandomUser());
console.log(getRandomUser());
