"use strict";
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 73. Understanding Getters
Object.defineProperty(exports, "__esModule", { value: true });
// class User {
//   constructor(
//     private firstname: string,
//     private lastName: string,
//   ) {}
//   get fullName() {
//     return this.firstname + ' ' + this.lastName;
//   }
// }
// const user1 = new User('John', 'Locke');
// console.log(user1.fullName);
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 74. Setting Values with Setters
// class User {
//   private _firstname: string = '';
//   private _lastName: string = '';
//   set firstName(name: string) {
//     if (name.trim() === '') {
//       throw new Error('Invalid name!');
//     }
//     this._firstname = name;
//   }
//   set lastName(name: string) {
//     if (name.trim() === '') {
//       throw new Error('Invalid name!');
//     }
//     this._lastName = name;
//   }
//   get fullName() {
//     return this._firstname + ' ' + this._lastName;
//   }
// }
// const user1 = new User();
// user1.firstName = 'John';
// user1.lastName = 'Locke';
// console.log(user1.fullName);
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 75. Exploring Static Properties & Methods
// class User {
//   private _firstname: string = '';
//   private _lastName: string = '';
//   set firstName(name: string) {
//     if (name.trim() === '') {
//       throw new Error('Invalid name!');
//     }
//     this._firstname = name;
//   }
//   set lastName(name: string) {
//     if (name.trim() === '') {
//       throw new Error('Invalid name!');
//     }
//     this._lastName = name;
//   }
//   get fullName() {
//     return this._firstname + ' ' + this._lastName;
//   }
//   static eid = 'USER';
//   static greet() {
//     console.log('Hello');
//   }
// }
// console.log(User.eid);
// User.greet();
// const user1 = new User();
// user1.firstName = 'John';
// user1.lastName = 'Locke';
// console.log(user1.fullName);
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 76. Understanding Inheritance
// class User {
//   private _firstname: string = '';
//   private _lastName: string = '';
//   set firstName(name: string) {
//     if (name.trim() === '') {
//       throw new Error('Invalid name!');
//     }
//     this._firstname = name;
//   }
//   set lastName(name: string) {
//     if (name.trim() === '') {
//       throw new Error('Invalid name!');
//     }
//     this._lastName = name;
//   }
//   get fullName() {
//     return this._firstname + ' ' + this._lastName;
//   }
//   static eid = 'USER';
//   static greet() {
//     console.log('Hello');
//   }
// }
// console.log(User.eid);
// User.greet();
// const user1 = new User();
// user1.firstName = 'John';
// user1.lastName = 'Locke';
// console.log(user1.fullName);
// class Employee extends User {
//   constructor(public jobTitle: string) {
//     super();
//     // super.firstName = 'John';
//   }
//   work() {
//     //.....
//   }
// }
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 77. The protected Modifier
// class User {
//   protected _firstname: string = '';
//   protected _lastName: string = '';
//   set firstName(name: string) {
//     if (name.trim() === '') {
//       throw new Error('Invalid name!');
//     }
//     this._firstname = name;
//   }
//   set lastName(name: string) {
//     if (name.trim() === '') {
//       throw new Error('Invalid name!');
//     }
//     this._lastName = name;
//   }
//   get fullName() {
//     return this._firstname + ' ' + this._lastName;
//   }
//   static eid = 'USER';
//   static greet() {
//     console.log('Hello');
//   }
// }
// class Employee extends User {
//   constructor(public jobTitle: string) {
//     super();
//     // super.firstName = 'John';
//   }
//   work() {
//     console.log((this._firstname = 'John'));
//     console.log((this._lastName = 'Locke'));
//     console.log(this.fullName);
//   }
// }
// const emp1 = new Employee('worker');
// emp1.work();
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 78. Making Sense Of Abstract Classes
class UIElement {
    identifier;
    constructor(identifier) {
        this.identifier = identifier;
    }
    clone(targetLocation) {
        // logic to duplicate the UI element
    }
}
// let uiElement = new UIElement(); //error
class SideDrawerElement extends UIElement {
    identifier;
    position;
    constructor(identifier, position) {
        super(identifier);
        this.identifier = identifier;
        this.position = position;
    }
}
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 79. Introducing Interfaces
//------------------------------------------------ 80. Creating a First Interface
//# sourceMappingURL=advanced.js.map