let data1: number;
let data2: string;
let data3: boolean;
let data4: string[] = [];
let data5: (string | number)[] = [];

data1 = 10;
data2 = "Hello";
data3 = true;
data4[0] = "xxxx";
data4[1] = "yyyy";
data4[2] = "zzzz";
data5[0] = "Hello";
data5[1] = 10;
data5[2] = "zzzz";

let data7: {
  name: string;
  age: number;
  salary: number;
};

data7 = {
  name: "John",
  age: 30,
  salary: 5000,
};
console.log(data7.name);
