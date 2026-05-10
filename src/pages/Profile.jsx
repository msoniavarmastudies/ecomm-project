import { useSelector } from 'react-redux';

const Profile = () => {
  const user = useSelector(state => state.auth.user); // Assumes auth state

  if (!user) return <p>Please log in.</p>;

  return (
    <section className="section__container">
      <h2 className="section__header">Your Profile</h2>
      <div className="space-y-4">
        <p><strong>Email:</strong> {user.email ? user.email : 'm.soniavarma.studies@gmail.com'}</p>
        <p><strong>Role:</strong> {user.role}</p>
        {/* Add more fields as needed */}
      </div>
    </section>
  );
};

export default Profile;