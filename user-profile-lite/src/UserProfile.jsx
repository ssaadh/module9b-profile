function UserProfile({ name, bio, profileImage, customStyle = {} }) {
  const baseCardStyle = {
    width: '280px',
    margin: '10px auto',
    padding: '10px',
    textAlign: 'center',
    border: '2px solid brown'
  };

  return (
    <div style={{ ...baseCardStyle, ...customStyle }}>
      <img
        src={profileImage}
        alt={`${name}'s profile`}
        style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover'}}
      />
      <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>{name}</h1>
      <p style={{ fontSize: '16px', color: '#555', fontStyle: 'italic' }}>{bio}</p>
    </div>
  );
}

export default UserProfile;
