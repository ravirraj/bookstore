import { useSelector } from "react-redux";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Profile</h1>

      <div className="space-y-3 text-gray-700">
        <p>
          <span className="font-semibold">Name:</span> {user?.name}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {user?.email}
        </p>
        <p>
          <span className="font-semibold">Role:</span> {user?.role}
        </p>
      </div>
    </div>
  );
};

export default Profile;
