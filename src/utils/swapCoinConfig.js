export const SWAP_COIN_VALUES = {
  Clothes: 10,
  Electronics: 25,
  Books: 5,
  "Home Goods": 15,
  Skill: 18,
  Other: 8,
};

export const INITIAL_BALANCE = 10;

export const getItemCoinValue = (category) => {
  return SWAP_COIN_VALUES[category] || SWAP_COIN_VALUES.Other;
};

export const addTransaction = (userId, type, amount, itemName, itemId) => {
  const transactions = JSON.parse(localStorage.getItem("transactions") || "[]");
  const transaction = {
    id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    userId,
    type,
    amount,
    itemName,
    itemId,
    timestamp: new Date().toISOString(),
  };
  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  return transaction;
};

export const getUserTransactions = (userId) => {
  const transactions = JSON.parse(localStorage.getItem("transactions") || "[]");
  return transactions.filter((t) => t.userId === userId).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

export const updateUserBalance = (userId, amount) => {
  const users = JSON.parse(localStorage.getItem("swapCircleUsers") || "[]");
  const updatedUsers = users.map((user) => {
    if (user.id === userId) {
      return {
        ...user,
        swapCoinBalance: (user.swapCoinBalance || 0) + amount,
      };
    }
    return user;
  });
  localStorage.setItem("swapCircleUsers", JSON.stringify(updatedUsers));
  
  const currentUser = JSON.parse(localStorage.getItem("swapCircleCurrentUser") || "{}");
  if (currentUser.id === userId) {
    currentUser.swapCoinBalance = (currentUser.swapCoinBalance || 0) + amount;
    localStorage.setItem("swapCircleCurrentUser", JSON.stringify(currentUser));
  }
  
  return updatedUsers.find((u) => u.id === userId);
};

export const getUserBalance = (userId) => {
  const users = JSON.parse(localStorage.getItem("swapCircleUsers") || "[]");
  const user = users.find((u) => u.id === userId);
  return user?.swapCoinBalance || 0;
};
