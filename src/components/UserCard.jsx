import maleAvatar from '../assets/male_avatar.png';
import femaleAvatar from '../assets/female_avatar.png';

const UserCard = ({ user }) => {
  const avatar = user.id % 2 === 0 ? femaleAvatar : maleAvatar;

  return (
    <div className="user-card">
      <div className="avatar">
        <img 
          src={avatar} 
          alt={user.name} 
        />
      </div>
      <div className="user-info">
        <h3>{user.name}</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        <p><strong>Company:</strong> {user.company.name}</p>
      </div>
    </div>
  );
};

export default UserCard;
