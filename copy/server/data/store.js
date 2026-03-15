import bcrypt from "bcryptjs";

// Simple in-memory store.
// In a real app you'd back this with a database.

const users = [];
const carts = new Map(); // userId -> [{ productId, quantity }]
const orders = [];

let nextUserId = 1;
let nextOrderId = 1;

export function createUser({ fullName, email, phone, password, role = "user" }) {
  const existing = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (existing) {
    throw new Error("User already exists with this email");
  }

  const passwordHash = bcrypt.hashSync(password, 10);

  const user = {
    id: String(nextUserId++),
    fullName,
    email,
    phone,
    role,
    passwordHash,
  };
  users.push(user);
  return user;
}

// Seed demo accounts expected by your frontend
(() => {
  try {
    createUser({
      fullName: "Admin User",
      email: "admin",
      phone: "0000000000",
      password: "admin123",
      role: "admin",
    });
  } catch {}

  try {
    createUser({
      fullName: "Seller User",
      email: "seller",
      phone: "0000000001",
      password: "seller123",
      role: "seller",
    });
  } catch {}
})();

export function findUserByEmail(email) {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id) {
  return users.find((u) => u.id === String(id));
}

export function getPublicUser(user) {
  if (!user) return null;
  const { passwordHash, ...rest } = user;
  return rest;
}

export function getCart(userId) {
  return carts.get(String(userId)) || [];
}

export function setCart(userId, items) {
  carts.set(String(userId), items);
}

export function createOrder({ userId, items, total }) {
  const order = {
    id: String(nextOrderId++),
    userId: String(userId),
    items,
    total,
    status: "created",
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  return order;
}

export function getOrdersForUser(userId) {
  return orders.filter((o) => o.userId === String(userId));
}

export function getAllOrders() {
  return orders;
}

