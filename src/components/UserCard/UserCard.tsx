import type { Users } from "@/types/UserCard";
import { getAvatarUrl } from "@/services/usersApi";
import { useNavigate } from "react-router-dom";

function UserCard({ user }: Users) {
  const navigate = useNavigate();

  return (
    <article
      className="cursor-pointer rounded-[10px] border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-30px_rgba(15,23,42,0.18)]"
      onClick={() => navigate(`/users/${user.id}`)}
    >
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[12px] bg-slate-100 ring-2 ring-blue-50">
          <img
            src={getAvatarUrl(user.email)}
            alt={user.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            {user.name}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{user.email}</p>
          <p className="text-sm text-slate-500">{user.company.name}</p>
        </div>
      </div>
    </article>
  );
}

export default UserCard;
