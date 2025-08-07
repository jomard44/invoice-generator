"use client";
import createClient from "@/utilies/supabase/client";
import { useState } from "react";

export default function NewClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase =  createClient();
    const { data: clients, error } = await supabase
      .from("clients")
      .insert({ name, email });
    if (error) {
      console.error("faild creating a new client", error.message);
    }
    setName("");
    setEmail("");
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
          Create Client
        </button>
      </form>
    </div>
  );
}
