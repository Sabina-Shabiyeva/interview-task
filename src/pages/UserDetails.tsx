import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchUsers } from "@/services/usersApi";
import type { User } from "@/types/UserCard";

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserData = async () => {
      try {
        const allUsers = await fetchUsers();
        const foundUser = allUsers.find((u) => u.id === Number(id));
        setUser(foundUser || null);
      } finally {
        setLoading(false);
      }
    };
    getUserData();
  }, [id]);

  if (loading) return <div className="p-20 text-center">Yüklənir...</div>;
  if (!user)
    return <div className="p-20 text-center">İstifadəçi tapılmadı.</div>;

  return (
    <section className="mx-auto max-w-[600px] px-4 py-10">
      <button
        onClick={() => navigate(-1)}
        className="cursor-pointer mb-6 flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline"
      >
        ← Geri qayıt
      </button>

      <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <img
          src={`https://i.pravatar.cc/150?u=${user.email}`}
          className="mb-6 h-24 w-24 rounded-2xl shadow-md"
          alt={user.name}
        />
        <h1 className="text-3xl font-bold text-slate-900">{user.name}</h1>
        <p className="text-lg text-blue-600">@{user.username}</p>

        <div className="mt-8 space-y-4 border-t pt-6 text-slate-600">
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Şirkət:</strong> {user.company.name}
          </p>
          <p>
            <strong>Telefon:</strong> {user.phone}
          </p>
          <p>
            <strong>Vebsayt:</strong> {user.website}
          </p>
        </div>
      </div>
    </section>
  );
};

export default UserDetails;
