class Student {
  fname: string = "";
  age: number = 0;

  constructor() {
    console.log("DTI-SAU");
  }
  showInfo() {
    console.log(`Name: ${this.fname}, Age: ${this.age}`);
  }
}

let ob1 = new Student();
let ob2 = new Student();

ob1.fname = "John";
ob1.age = 20;
ob1.showInfo();
