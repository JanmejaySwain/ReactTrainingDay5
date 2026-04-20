import { use } from 'react';
import { usersPromise } from '../data';
import UserCard from './UserCard';

const UserList = () => {
  const users = use(usersPromise);

  return (
    <div className="user-grid">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};

export default UserList;
