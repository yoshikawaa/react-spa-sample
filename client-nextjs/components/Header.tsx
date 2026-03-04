"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { postLogout } from "@/features/auth/api/auth";
import { Button } from "@/components/ui/button";

export function Header() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await postLogout();
    logout();
    router.push("/");
  };

  return (
    <nav className="bg-gray-800 p-4 mb-8">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="text-white font-bold text-xl">Next.js SPA Sample</Link>
        <ul className="flex space-x-4 items-center">
          <li>
            <Link href="/customers" className="text-gray-300 hover:text-white">Customer List</Link>
          </li>
          <li className="flex items-center space-x-2">
          {user ? (
            <>
              <span className="text-gray-300">👤 {user.username}さん</span>
              <Button onClick={handleLogout} className="py-1 px-3">Logout</Button>
            </>
          ) : (
            <Link href="/" className="text-gray-300 hover:text-white">Login</Link>
          )}
          </li>
        </ul>
      </div>
    </nav>
  );
}
