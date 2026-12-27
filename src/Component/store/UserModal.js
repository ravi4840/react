function UserModal({ user, closeModal }) {
  return (
    <div className="user-modal-overlay">
      <div className="user-modal">
        <button onClick={closeModal}>×</button>

        <h2>{user.name}</h2>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        <p><strong>Company:</strong> {user.company.name}</p>
        <p><strong>City:</strong> {user.address.city}</p>
      </div>
    </div>
  );
}

export default UserModal;