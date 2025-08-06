"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let sum = function (n1, n2) {
    console.log(n1 + n2);
};
let sum2 = (n1, n2) => {
    console.log(n1 + n2);
};
let sum3 = (n1, n2) => {
    return n1 + n2;
};
sum(10, 20);
sum2(10, 20);
console.log(sum3(10, 20));
//# sourceMappingURL=test06.js.map