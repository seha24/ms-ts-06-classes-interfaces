"use strict";
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 69. Creating a First Class
Object.defineProperty(exports, "__esModule", { value: true });
// // class User {
// //   name = 'John';
// // }
// class User {
//   name: string;
//   age: number;
//   constructor(n: string, a: number) {
//     this.name = n;
//     this.age = a;
//   }
// }
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 70. A Useful TypeScript Shortcut & Compiling to JavaScript
// class User {
//   constructor(
//     public name: string,
//     public age: number,
//   ) {}
// }
// const newUser1 = new User('John', 36);
// const newUser2 = new User('kate', 27);
// console.log(newUser1);
// console.log(newUser2);
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 71. Making Sense of public and private
// class User {
//   // #role = 'admin';
//   // public hobbies: string[] = [];
//   hobbies: string[] = [];
//   constructor(
//     public name: string,
//     private age: number,
//   ) {}
//   greet() {
//     console.log(`Hi, my name is ${this.name} and i'm ${this.age} years old.`);
//   }
// }
// const newUser1 = new User('John', 36);
// const newUser2 = new User('kate', 27);
// newUser1.name = 'Charlie';
// // newUser1.age = 33;
// console.log(newUser1);
// console.log(newUser2);
// newUser1.greet();
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 72. Marking Fields as readonly
// class User {
//   readonly hobbies: string[] = [];
//   constructor(
//     public name: string,
//     private readonly age: number,
//   ) {}
//   greet() {
//     console.log(`Hi, my name is ${this.name} and i'm ${this.age} years old.`);
//   }
// }
// const newUser1 = new User('John', 36);
// const newUser2 = new User('kate', 27);
// newUser1.name = 'Charlie';
// // newUser1.hobbies = ['Coding', 'Cooking']; // readonly property, we can not assign an new array
// newUser1.hobbies.push('Coding', 'Cooking'); // but we can change the same array
// console.log(newUser1);
// console.log(newUser2);
// newUser1.greet();
//# sourceMappingURL=basics.js.map