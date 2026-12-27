function UserCard({ user, onClick }) {
  return (
    <div className="user-card" onClick={onClick}>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.company.name}</p>
    </div>
  );
}

export default UserCard;