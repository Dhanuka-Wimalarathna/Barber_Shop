import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Mock booking history (replace with Supabase query later)
const MOCK_BOOKINGS = [
  {
    id: "bk_001",
    service: "The Works",
    barber: "Rohan Silva",
    date: "Mar 15, 2026",
    time: "10:00 AM",
    status: "upcoming",
    price: "LKR 4,500",
  },
  {
    id: "bk_002",
    service: "Skin Fade",
    barber: "Kamal Perera",
    date: "Feb 28, 2026",
    time: "2:00 PM",
    status: "completed",
    price: "LKR 2,000",
  },
  {
    id: "bk_003",
    service: "Hot Towel Shave",
    barber: "Nishan Fernando",
    date: "Feb 10, 2026",
    time: "11:00 AM",
    status: "completed",
    price: "LKR 2,000",
  },
  {
    id: "bk_004",
    service: "Classic Cut",
    barber: "Rohan Silva",
    date: "Jan 22, 2026",
    time: "9:00 AM",
    status: "cancelled",
    price: "LKR 1,500",
  },
];

const STATUS_STYLES: Record<string, string> = {
  upcoming: "border-[#c9a84c]/50 text-[#c9a84c] bg-[#c9a84c]/10",
  completed: "border-green-500/30 text-green-400 bg-green-500/10",
  cancelled: "border-red-500/30 text-red-400 bg-red-500/10",
};

type Tab = "bookings" | "profile";

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("bookings");

  // Edit profile state
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name ?? "",
    phone: user?.phone ?? "",
  });
  const [saveMsg, setSaveMsg] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSaveProfile = () => {
    updateProfile(editForm);
    setEditing(false);
    setSaveMsg("Profile updated successfully.");
    setTimeout(() => setSaveMsg(""), 3000);
  };

  if (!user) return null;

  return (
    <div className="overflow-x-hidden">
      {/* Profile Header */}
      <section className="scissors-bg py-16 px-6 border-b border-[#c9a84c]/20">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="flex items-center gap-6">
            {/* Avatar */}
            <div className="w-16 h-16 bg-[#c9a84c] text-[#0d0d0d] font-headline text-3xl flex items-center justify-center shrink-0">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="font-body tracking-[0.3em] text-[#c9a84c] text-xs uppercase mb-1">
                Member since {user.joinedDate}
              </p>
              <h1 className="font-display text-4xl">{user.name}</h1>
              <p className="font-body text-[#f5f0e8]/45 mt-1">{user.email}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              to="/booking"
              className="bg-[#c9a84c] text-[#0d0d0d] font-headline tracking-widest px-6 py-3 hover:bg-[#f5f0e8] transition-all duration-300 text-sm"
            >
              BOOK NOW
            </Link>
            <button
              onClick={handleLogout}
              className="border border-[#c9a84c]/30 text-[#f5f0e8]/50 font-headline tracking-widest px-6 py-3 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300 text-sm"
            >
              SIGN OUT
            </button>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-16.25 z-40 bg-[#0d0d0d]/90 backdrop-blur-sm border-b border-[#c9a84c]/10 px-6 py-4">
        <div className="max-w-5xl mx-auto flex gap-2">
          {(["bookings", "profile"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`font-headline tracking-widest text-sm px-6 py-2 transition-all duration-300 ${
                tab === t
                  ? "bg-[#c9a84c] text-[#0d0d0d]"
                  : "border border-[#c9a84c]/20 text-[#f5f0e8]/50 hover:border-[#c9a84c]/50 hover:text-[#f5f0e8]"
              }`}
            >
              {t === "bookings" ? "MY BOOKINGS" : "MY PROFILE"}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* ── Bookings Tab ── */}
        {tab === "bookings" && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl">Appointment History</h2>
              <span className="font-body text-[#f5f0e8]/35 text-sm tracking-widest uppercase">
                {MOCK_BOOKINGS.length} bookings
              </span>
            </div>

            <div className="grid gap-4">
              {MOCK_BOOKINGS.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-[#c9a84c]/15 bg-[#111111] p-6 flex flex-col sm:flex-row justify-between gap-4 group hover:border-[#c9a84c]/35 transition-all duration-300"
                >
                  <div className="flex gap-5 items-start">
                    <div className="w-10 h-10 border border-[#c9a84c]/30 flex items-center justify-center shrink-0 font-headline text-[#c9a84c]">
                      ✦
                    </div>
                    <div>
                      <h3 className="font-display text-xl mb-1">
                        {booking.service}
                      </h3>
                      <div className="font-body text-[#f5f0e8]/45 text-sm space-y-0.5">
                        <div>{booking.barber}</div>
                        <div>
                          {booking.date} at {booking.time}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3">
                    <span className="font-headline text-lg gold">
                      {booking.price}
                    </span>
                    <span
                      className={`font-body text-xs tracking-widest uppercase px-3 py-1 border ${STATUS_STYLES[booking.status]}`}
                    >
                      {booking.status}
                    </span>
                    {booking.status === "completed" && (
                      <Link
                        to="/booking"
                        className="font-body text-xs tracking-widest uppercase text-[#c9a84c] hover:underline"
                      >
                        Rebook →
                      </Link>
                    )}
                    {booking.status === "upcoming" && (
                      <button className="font-body text-xs tracking-widest uppercase text-red-400/60 hover:text-red-400 transition-colors">
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Profile Tab ── */}
        {tab === "profile" && (
          <div className="max-w-xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl">Personal Details</h2>
              {!editing && (
                <button
                  onClick={() => {
                    setEditForm({ name: user.name, phone: user.phone });
                    setEditing(true);
                  }}
                  className="border border-[#c9a84c]/30 text-[#c9a84c] font-headline tracking-widest text-xs px-5 py-2 hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition-all duration-300"
                >
                  EDIT
                </button>
              )}
            </div>

            {saveMsg && (
              <div className="border border-green-500/30 bg-green-500/10 text-green-400 font-body text-sm px-4 py-3 mb-6">
                {saveMsg}
              </div>
            )}

            <div className="border border-[#c9a84c]/20 bg-[#111111]">
              {editing ? (
                <div className="p-6 grid gap-5">
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-[#f5f0e8]/50 block mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) =>
                        setEditForm((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-[#f5f0e8]/50 block mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={editForm.phone}
                      onChange={(e) =>
                        setEditForm((p) => ({ ...p, phone: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-[#f5f0e8]/50 block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={user.email}
                      disabled
                      className="opacity-40 cursor-not-allowed"
                    />
                    <p className="font-body text-xs text-[#f5f0e8]/30 mt-1">
                      Email cannot be changed.
                    </p>
                  </div>
                  <div className="flex gap-3 mt-2">
                    <button
                      onClick={handleSaveProfile}
                      className="bg-[#c9a84c] text-[#0d0d0d] font-headline tracking-widest px-8 py-3 hover:bg-[#f5f0e8] transition-all duration-300"
                    >
                      SAVE
                    </button>
                    <button
                      onClick={() => setEditing(false)}
                      className="border border-[#c9a84c]/30 text-[#f5f0e8]/50 font-headline tracking-widest px-8 py-3 hover:border-[#c9a84c] hover:text-[#f5f0e8] transition-all duration-300"
                    >
                      CANCEL
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {[
                    { label: "Full Name", val: user.name },
                    { label: "Email", val: user.email },
                    { label: "Phone", val: user.phone },
                    {
                      label: "Preferred Barber",
                      val: user.preferredBarber || "None set",
                    },
                    { label: "Member Since", val: user.joinedDate },
                  ].map((row, i) => (
                    <div
                      key={row.label}
                      className={`flex justify-between items-center p-5 ${i !== 0 ? "border-t border-[#c9a84c]/10" : ""}`}
                    >
                      <div className="font-body text-xs tracking-widest uppercase text-[#f5f0e8]/35">
                        {row.label}
                      </div>
                      <div className="font-body text-lg text-[#f5f0e8]">
                        {row.val}
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* Danger zone */}
            <div className="mt-10 border border-red-500/15 bg-red-500/5 p-6">
              <h3 className="font-display text-lg text-red-400/80 mb-2">
                Danger Zone
              </h3>
              <p className="font-body text-[#f5f0e8]/35 text-sm mb-4">
                Once you delete your account, all your bookings and data will be
                permanently removed.
              </p>
              <button className="border border-red-500/30 text-red-400/60 font-headline tracking-widest text-xs px-5 py-2 hover:border-red-500 hover:text-red-400 transition-all duration-300">
                DELETE ACCOUNT
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
