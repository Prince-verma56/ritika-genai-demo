import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, X } from "lucide-react";
import { Button } from "../components/shared/Button";
import { Card } from "../components/shared/Card";
import { useAuthStore } from '@/features/auth/store';
import { useAuth } from "../hooks/useAuth";

export function Profile() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const { updateProfileMutation } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setRole(user.role);
      setAvatar(user.avatar ?? "");
    }
  }, [user]);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    updateProfileMutation.mutate(
      { name: name.trim(), role: role.trim(), avatar: avatar.trim() },
      {
        onSuccess: () => setIsEditing(false)
      }
    );
  }

  const userInitials = name
    ? name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "GV";

  return (
    <div>
      <main className="mx-auto max-w-4xl px-6 py-10">
        <Card>
          <div className="flex flex-wrap items-center gap-6">
            {avatar ? (
              <img src={avatar} alt={name} className="h-20 w-20 rounded-2xl object-cover border border-border" />
            ) : (
              <div className="grid h-20 w-20 place-items-center rounded-2xl bg-primary text-2xl font-bold text-white">
                {userInitials}
              </div>
            )}
            
            <div className="flex-1">
              <h1 className="font-heading text-4xl">{name || "GeoVision User"}</h1>
              <p className="text-muted">{user?.email} • {role || "Analyst"}</p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
              <Button variant="outline" onClick={handleLogout} className="border-error/40 hover:bg-error/10 text-error dark:text-error hover:text-white hover:border-error">
                <LogOut className="h-4.5 w-4.5" /> Logout
              </Button>
            </div>
          </div>
        </Card>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["Recent Analysis", "5"],
            ["Saved Projects", "3"],
            ["Download History", "8"]
          ].map(([item, count]) => (
            <Card key={item}>
              <h3 className="font-heading text-xl">{item}</h3>
              <p className="mt-2 text-3xl font-bold">{count}</p>
            </Card>
          ))}
        </div>
      </main>

      {/* Edit Profile Modal Dialog */}
      {isEditing && (
        <div className="fixed inset-0 z-[3000] grid place-items-center bg-black/60 p-4">
          <Card className="w-full max-w-[440px] p-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <h2 className="font-heading text-2xl">Edit Profile</h2>
                <p className="text-sm text-muted">Update your public credentials</p>
              </div>
              <Button variant="ghost" onClick={() => setIsEditing(false)} aria-label="Close modal">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Display Name</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Demo Analyst"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 text-sm outline-none text-slate-900 dark:text-foreground placeholder-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Title / Role</label>
                <input
                  type="text"
                  placeholder="e.g. City Intelligence Lead"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 text-sm outline-none text-slate-900 dark:text-foreground placeholder-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Avatar Image URL</label>
                <input
                  type="url"
                  placeholder="https://example.com/avatar.jpg"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="w-full rounded-xl border border-border bg-slate-100 dark:bg-white/5 px-4 py-3 text-sm outline-none text-slate-900 dark:text-foreground placeholder-slate-400"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-border mt-6">
                <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={updateProfileMutation.isLoading || !name.trim()}>
                  {updateProfileMutation.isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
