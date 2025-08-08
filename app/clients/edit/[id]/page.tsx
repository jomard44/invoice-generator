"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import createClient from "@/utilies/supabase/client";

export default function Edit({ params }: { params: { id: string } }) {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const getClient = async () => {
      const { data, error } = await supabase
        .from("clients")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error) {
        console.error("Error getting client data:", error.message);
      }

      if (data) {
        setName(data.name);
        setEmail(data.email);
      }
    };

    getClient();
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase
      .from("clients")
      .update({ name, email })
      .eq("id", params.id);

    if (error) {
      console.error("Failed to update client:", error.message);
      return;
    }

    router.push("/clients");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 items-center justify-center w-60 p-6 bg-white rounded shadow"
      >
        <label>Enter name</label>
        <input
          className="bg-amber-200 border-2 rounded w-full px-2 py-1"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label>Enter email</label>
        <input
          className="bg-amber-200 border-2 rounded w-full px-2 py-1"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          type="submit"
          className="bg-amber-800 border-2 rounded font-bold text-white w-full py-2"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}
