class Person {
  constructor(name) {
    console.log("2. Inside Person constructor");
    this.name = name;
  }

  role() {
    console.log("5. Inside Person.prototype.role()");
    return `${this.name} is a person`;
  }
}

class Teacher extends Person {
  constructor(name, subject) {
    console.log("1. Inside Teacher constructor (before super)");
    super(name);
    console.log("3. Back in Teacher constructor (after super)");
    this.subject = subject;
  }

  role() {
    console.log("4. Inside Teacher.prototype.role()");
    return `${super.role()} who teaches ${this.subject}`;
  }
}

const t = new Teacher("Riya", "Math");
console.log("Result:", t.role());
