//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 79. Introducing Interfaces
//------------------------------------------------ 80. Creating a First Interface

// interface Authenticatable {
//   email: string;
//   password: string;

//   login(): void;
//   logout(): void;
// }

//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//------------------------------------------------ 81. Interfaces As Object Types

// interface Authenticatable {
//   email: string;
//   password: string;

//   login(): void;
//   logout(): void;
// }

// let user: Authenticatable;
// user = {
//   email: 'test@example.com',
//   password: '1234',

//   login() {
//     // reach out to a database, check credentials, create a session
//   },

//   logout() {
//     // clear the session
//   },
// };

//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//----------------------------------------- 82. Interfaces vs Type Aliases & Understanding Declaration Merging

// interface Authenticatable {
//   email: string;
//   password: string;

//   login(): void;
//   logout(): void;
// }

// interface Authenticatable {
//   role: string;
// }

//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//----------------------------------------- 84. Implementing Interfaces

// interface Authenticatable {
//   email: string;
//   password: string;

//   login(): void;
//   logout(): void;
// }

// class AuthenticatableUser implements Authenticatable {
//   constructor(
//     public userName: string,
//     public email: string,
//     public password: string,
//   ) {}

//   login(): void {
//     //...
//   }
//   logout(): void {
//     //...
//   }
// }

// let user: Authenticatable;
// user = {
//   email: 'test@example.com',
//   password: '1234',

//   login() {
//     // reach out to a database, check credentials, create a session
//   },

//   logout() {
//     // clear the session
//   },
// };

//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//----------------------------------------- 85. Ensuring Base Types with Interfaces

// interface Authenticatable {
//   email: string;
//   password: string;

//   login(): void;
//   logout(): void;
// }

// class AuthenticatableUser implements Authenticatable {
//   constructor(
//     public userName: string,
//     public email: string,
//     public password: string,
//   ) {}

//   login(): void {
//     //...
//   }
//   logout(): void {
//     //...
//   }
// }

// // function authenticate(user: { login(): void }) {}
// function authenticate(user: Authenticatable) {
//   user.login();
// }

// let user: Authenticatable;
// user = {
//   email: 'test@example.com',
//   password: '1234',

//   login() {
//     // reach out to a database, check credentials, create a session
//   },

//   logout() {
//     // clear the session
//   },
// };

//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//----------------------------------------- 86. Extending Interfaces

// interface Authenticatable {
//   email: string;
//   password: string;

//   login(): void;
//   logout(): void;
// }

// interface AuthenticatableAdmin extends Authenticatable {
//   role: 'admin' | 'superAdmin';
// }

// class AuthenticatableUser implements Authenticatable {
//   constructor(
//     public userName: string,
//     public email: string,
//     public password: string,
//   ) {}

//   login(): void {
//     //...
//   }
//   logout(): void {
//     //...
//   }
// }

// // function authenticate(user: { login(): void }) {}
// function authenticate(user: Authenticatable) {
//   user.login();
// }

// let user: Authenticatable;
// user = {
//   email: 'test@example.com',
//   password: '1234',

//   login() {
//     // reach out to a database, check credentials, create a session
//   },

//   logout() {
//     // clear the session
//   },
// };

//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------
//----------------------------------------- 87. How Interfaces Get (Not) Compiled To JavaScript

interface Authenticatable {
  email: string;
  password: string;

  login(): void;
  logout(): void;
}

interface AuthenticatableAdmin extends Authenticatable {
  role: 'admin' | 'superAdmin';
}

class AuthenticatableUser implements Authenticatable {
  constructor(
    public userName: string,
    public email: string,
    public password: string,
  ) {}

  login(): void {
    //...
  }
  logout(): void {
    //...
  }
}

// function authenticate(user: { login(): void }) {}
function authenticate(user: Authenticatable) {
  user.login();
}

let user: Authenticatable;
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
