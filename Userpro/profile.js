"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addUser = addUser;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
exports.getUsers = getUsers;
var users = [];
function addUser(id, name, email) {
    var newUser = {
        id: id,
        name: name,
        email: email,
        createdAt: new Date()
    };
    users.push(newUser);
    return newUser;
}
function updateUser(id, updatedData) {
    var user = users.find(function (u) { return u.id === id; });
    if (!user) {
        console.log("User with id ".concat(id, " not found."));
        return null;
    }
    if (updatedData.name !== undefined)
        user.name = updatedData.name;
    if (updatedData.email !== undefined)
        user.email = updatedData.email;
    return user;
}
function deleteUser(id) {
    var index = users.findIndex(function (u) { return u.id === id; });
    if (index === -1) {
        console.log("User with id ".concat(id, " not found."));
        return false;
    }
    users.splice(index, 1);
    return true;
}
function getUsers() {
    return users;
}
console.log("👉 Adding Users:");
addUser(1, "Alice", "alice@example.com");
addUser(2, "Bob");
console.log(getUsers());
console.log("\n👉 Updating User 1:");
updateUser(1, { name: "Alice Smith", email: "alice.smith@example.com" });
console.log(getUsers());
console.log("\n👉 Deleting User 2:");
deleteUser(2);
console.log(getUsers());
console.log("\n👉 Attempting to update non-existing user:");
updateUser(99, { name: "Unknown" });
