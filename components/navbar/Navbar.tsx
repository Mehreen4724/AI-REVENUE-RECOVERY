"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function Navbar() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setEmail(data.user?.email ?? null);
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  return (
    <div className="w-full h-14 bg-white border-b flex items-center justify-between px-6">
      <span className="font-semibold">Dashboard</span>
      <div className="flex items-center gap-4">
        <select className="border rounded px-2 py-1 text-sm">
          <option>Demo Fashion Store</option>
        </select>
        {email && (
          <span className="text-sm text-gray-500 hidden sm:inline">{email}</span>
        )}
        <button
          onClick={handleLogout}
          className="text-sm font-medium text-red-500 hover:text-red-600 border border-red-200 hover:bg-red-50 px-3 py-1.5 rounded-md transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}