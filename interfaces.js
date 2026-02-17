"use strict";
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 79. Introducing Interfaces
//------------------------------------------------ 80. Creating a First Interface
Object.defineProperty(exports, "__esModule", { value: true });
class AuthenticatableUser {
    userName;
    email;
    password;
    constructor(userName, email, password) {
        this.userName = userName;
        this.email = email;
        this.password = password;
    }
    login() {
        //...
    }
    logout() {
        //...
    }
}
// function authenticate(user: { login(): void }) {}
function authenticate(user) {
    user.login();
}
let user;
user = {
    email: 'test@example.com',
    password: '1234',
    login() {
        // reach out to a database, check credentials, create a session
    },
    logout() {
        // clear the session
    },
};
//# sourceMappingURL=interfaces.js.map