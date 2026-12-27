const numbers = [1, 2, 3];

//Array toolbox => Array.prototype
//Universal toolbox => Object.prototype  // numbers.toString()
// numbers → Array.prototype → Object.prototype → null
//
// "Hello" -> "hello".toUpperCase() string.prototype => object.prototype => null

console.log("Array prototype:", Object.getPrototypeOf(numbers) === Array.prototype);
console.log("Own push?", Object.hasOwn(numbers, "push"));
console.log("Inherited push?", "push" in numbers);

const animal = {
  speak() {
    return `${this.name} makes a sound`;
  },
};

// dog => animal => object.prototype => null

const dog = Object.create(animal);
dog.name = "Bruno";
console.log("From prototype:", dog.speak());

dog.speak = function () {
  return `${this.name} barks`;
};
console.log("Own method wins:", dog.speak());
console.log("Prototype unchanged:", animal.speak.call({ name: "Cat" }));
