type UserProps = {
  name: string;
  role: string;
  city: string;
  email: string;
};

export default function UserProfileCard({ name, role, city, email }: UserProps) {
  return (
    <div className="p-6 bg-white text-black rounded-lg shadow-md border">
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-gray-600">{role}</p>
      <p className="text-sm text-gray-500 mt-2">Город: {city}</p>
      <p className="text-sm text-blue-600">{email}</p>
    </div>
  );
}