"use strict";
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 73. Understanding Getters
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    firstname;
    lastName;
    constructor(firstname, lastName) {
        this.firstname = firstname;
        this.lastName = lastName;
    }
    get fullName() {
        return this.firstname + ' ' + this.lastName;
    }
}
const user1 = new User('John', 'Locke');
console.log(user1.fullName);
//# sourceMappingURL=advanced.js.map