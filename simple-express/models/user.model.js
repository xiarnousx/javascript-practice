import { stringify, v4 as uuid }  from "uuid"
import db from '../db/index.js';
export class User {
    constructor(name, age) {
        this.id = uuid();
        this.name = name;
        this.age = age;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            age: this.age
        }
    }
}

User.find = function (id = false) {
    if (!id) {
        return db.data.users;
    } else {
        return db.data.users.find((item) => item.id === id)
    }
};
User.update = function(id, update) {
     const index = db.data.users.findIndex((item) => item.id === id);

    if (index === -1) {
        return false;
    }

    db.data.users[index] = {...db.data.users[index], ...update};
};
User.remove = function(id) {
    const index = db.data.users.findIndex((item) => item.id === id);

    if (index === -1) {
        return false;
    }

    db.data.users.splice(index, 1);
};
User.prototype.save = function() {};
