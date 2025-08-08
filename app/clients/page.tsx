import { createClient } from "@/utilies/supabase/server";
import { redirect } from "next/dist/server/api-utils";
import Link from "next/link";



export default async function Clients() {

  const supabase = await createClient();

  const { data: clients, error } = await supabase.from("clients").select("*");

  if (error) {
    console.error("cant load clents", error);
  }

  return (
    <div className="flex flex-col items-center mt-25 h-screen">
      <h1 className="font-bold text-white text-center border-b-3 w-full border-b-black">
        your clients
      </h1>
      {clients && clients.length > 0 ? (
        clients.map((client: any) => {
          return (
            <div className="flex gap-3 items-baseline" key={client.id}>
              <h2 className=" font-semibold">name:{client.name}</h2>
              <p className="text-gray-600">email:{client.email}</p>
              <Link href={`/clients/edit/${client.id}`}>eddit</Link>
            </div> 
          );
        })
      ) : (
        <p>no clients found</p>
      )}
      <Link href="/clients/new">
        <button className="bg-amber-500/50 font-bold text-black border-none rounded w-full">
          Create a new client
        </button>
      </Link>
    </div>
    
  );
  
}
