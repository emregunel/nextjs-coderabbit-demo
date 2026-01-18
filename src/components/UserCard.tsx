"use client";

import { useState, useEffect } from "react";
import { User, fetchUser, formatUserName, isAdmin } from "@/lib/userUtils";

interface UserCardProps {
  userId: number;
}

export default function UserCard({ userId }: UserCardProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId).then((data) => {
      setUser(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4 border rounded-lg shadow-md">
      <h2 className="text-xl font-bold">{formatUserName(user!)}</h2>
      <p className="text-gray-600">{user?.email}</p>
      {isAdmin(user!) && (
        <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">
          Admin
        </span>
      )}
    </div>
  );
}
