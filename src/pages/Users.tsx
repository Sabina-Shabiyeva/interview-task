import { useEffect, useMemo, useState } from "react";
import SearchBar from "@/components/SearchBar/SearchBar";
import UserCard from "@/components/UserCard/UserCard";
import { fetchUsers } from "@/services/usersApi";
import type { User } from "@/types/UserCard";
import UserSkeleton from "@/components/UserSkeleton";

function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError("Məlumat yüklənərkən xəta baş verdi.");
      } finally {
        setLoading(false);
      }
    };
    getUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const query = debouncedSearchTerm.toLowerCase().trim();
    if (!query) return users;
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.company.name.toLowerCase().includes(query),
    );
  }, [debouncedSearchTerm, users]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const currentItems = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <section className="mx-auto max-w-[700px] px-4 py-10">
      <h1 className="mb-8 text-3xl font-extrabold text-[#1e293b]">Users</h1>

      <div className="flex flex-col gap-6">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          loading={loading}
          placeholder="Search..."
        />

        {error && (
          <div className="rounded-xl border border-rose-100 bg-rose-50 p-4 text-center text-rose-600">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-4">
          {loading ? (
            [...Array(4)].map((_, i) => <UserSkeleton key={i} />)
          ) : currentItems.length === 0 ? (
            <div className="py-20 text-center text-slate-400">
              İstifadəçi tapılmadı.
            </div>
          ) : (
            currentItems.map((user) => <UserCard key={user.id} user={user} />)
          )}
        </div>

        {!loading && filteredUsers.length > 4 && (
          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Showing {currentItems.length} of {filteredUsers.length} users
            </p>

            <div className="flex items-center gap-6">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="text-sm font-bold text-blue-600 hover:underline disabled:text-slate-300"
              >
                Previous
              </button>

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="rounded-lg bg-[#2563eb] px-6 py-2 text-sm font-bold text-white shadow-md hover:bg-blue-700 disabled:bg-slate-300"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Users;
