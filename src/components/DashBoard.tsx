import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../features/mainSlice";
import type { AppDispatch, RootState } from "../app/store";

export default function DashBoard() {
  const dispatch = useDispatch<AppDispatch>();

  const { userData, loading, error } = useSelector(
    (state: RootState) => state.main,
  );

  const [selectedUser, setSelectedUser] = useState<
    (typeof userData)[number] | null
  >(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <p className="p-8 text-white-500">Loading users...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <main className="min-h-screen bg-gray-50 p-5">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-[var(--text)]">Users</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          View all registered users.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white">
        <div className="border-b border-[var(--border)] px-6 py-4">
          <h2 className="font-semibold text-[var(--text)]">
            All Users ({userData.length})
          </h2>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {userData.length === 0 ? (
            <p className="p-6 text-sm text-[var(--text-secondary)]">
              No users found.
            </p>
          ) : (
            userData.map((user) => (
              <div
                key={user.id}
                onClick={() => setSelectedUser(user)}
                className="flex cursor-pointer flex-col gap-3 px-6 py-4 transition-colors hover:bg-[var(--accent-bg)] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-bg)] font-semibold text-[var(--accent)]">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text)]">
                      {user.name}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {user.email}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[var(--text-secondary)] sm:text-right">
                  {user.city}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div
          onClick={() => setSelectedUser(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute right-5 top-5 text-gray-400 hover:text-gray-900"
            >
              ✕
            </button>

            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-xl font-bold text-blue-600">
                {selectedUser.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedUser.name}
                </h2>
                <p className="text-sm text-gray-500">User Profile</p>
              </div>
            </div>

            <div className="space-y-4 rounded-xl bg-gray-50 p-5">
              <div>
                <p className="text-xs text-gray-400">Email</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedUser.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">City</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedUser.city}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">User ID</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedUser.id}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
