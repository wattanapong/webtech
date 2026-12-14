class Animal {
  constructor(name) { this.name = name; }
  sayHello() { console.log(`Hello, I'm ${this.name}`); }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);               // call parent constructor
    this.breed = breed;
  }
  bark() { console.log("Woof!"); }
  sayHello() {                 // override = polymorphism
    super.sayHello();
    console.log(`I'm a ${this.breed}`);
  }
}
const dog = new Dog("Buddy", "Golden Retriever");
dog.sayHello(); dog.bark();
