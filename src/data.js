export const fetchUsers = () => {
  return fetch('https://jsonplaceholder.typicode.com/users').then((res) => res.json());
};

export const usersPromise = fetchUsers();
