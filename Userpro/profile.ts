export interface User {
  id: number;               
  name: string;             
  email?: string | undefined;           
  readonly createdAt: Date; 
}

const users: User[] = [];

type UpdateUserData = {
  name?: string;
  email?: string;
};

export function addUser(id: number, name: string, email?: string): User {
  const newUser: User = {
    id,
    name,
    email,
    createdAt: new Date()
  };
  users.push(newUser);
  return newUser;
}

export function updateUser(id: number, updatedData: UpdateUserData): User | null {
  const user = users.find(u => u.id === id);
  if (!user) {
    console.log(`User with id ${id} not found.`);
    return null;
  }

  if (updatedData.name !== undefined) user.name = updatedData.name;
  if (updatedData.email !== undefined) user.email = updatedData.email;

  return user;
}

export function deleteUser(id: number): boolean {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) {
    console.log(`User with id ${id} not found.`);
    return false;
  }
  users.splice(index, 1);
  return true;
}

export function getUsers(): User[] {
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
