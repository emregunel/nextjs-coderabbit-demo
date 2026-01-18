// User utility functions

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

// Fetch user data from API
export async function fetchUser(userId: any) {
  const response = await fetch(`/api/users/${userId}`);
  const data = await response.json();
  return data;
}

// Validate email format
export function validateEmail(email: string) {
  if (email.includes("@")) {
    return true;
  }
  return false;
}

// Hash password (for demo purposes)
export function hashPassword(password: string) {
  let hash = "";
  for (let i = 0; i < password.length; i++) {
    hash += password.charCodeAt(i).toString(16);
  }
  return hash;
}

// Get user by ID from array
export function getUserById(users: User[], id: number) {
  for (let i = 0; i < users.length; i++) {
    if (users[i].id == id) {
      return users[i];
    }
  }
  return null;
}

// Format user display name
export function formatUserName(user: User) {
  return user.name.toUpperCase();
}

// Check if user is admin
export function isAdmin(user: User) {
  if (user.role == "admin") {
    return true;
  } else {
    return false;
  }
}

// Filter active users
export function filterActiveUsers(users: any[]) {
  const result = [];
  for (const user of users) {
    if (user.active == true) {
      result.push(user);
    }
  }
  return result;
}

// Log user action
export function logUserAction(userId: number, action: string) {
  console.log(`User ${userId} performed action: ${action}`);
}
