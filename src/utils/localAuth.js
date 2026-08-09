import bcrypt from 'bcryptjs';

const USERS_KEY = 'divine_lineage_users';
const CURRENT_USER_KEY = 'divine_lineage_current_user';

const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : {};
};

export const registerUser = async (username, password) => {
  const users = getUsers();
  const lowerUsername = username.toLowerCase().trim();

  if (!lowerUsername) return { success: false, message: 'Username cannot be blank.' };
  if (users[lowerUsername]) return { success: false, message: 'Username already taken.' };

  const hashedPassword = await bcrypt.hash(password, 10);

  users[lowerUsername] = {
    username: username.trim(),
    password: hashedPassword,
    created: new Date().toISOString(),
  };

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  localStorage.setItem(CURRENT_USER_KEY, username.trim());
  return { success: true, message: 'Account created!' };
};

export const loginUser = async (username, password) => {
  const users = getUsers();
  const lowerUsername = username.toLowerCase().trim();
  const user = users[lowerUsername];

  if (!user) return { success: false, message: 'User not found.' };

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return { success: false, message: 'Incorrect password.' };

  localStorage.setItem(CURRENT_USER_KEY, user.username);
  return { success: true, message: 'Welcome back!' };
};

export const getCurrentUser = () => localStorage.getItem(CURRENT_USER_KEY);
export const logoutUser = () => localStorage.removeItem(CURRENT_USER_KEY);