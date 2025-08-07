import Link from "next/link";
import { SignedIn, UserButton } from "@clerk/nextjs";

export default function NavBar() {
  return (
    <>
      <nav className="bg-black/88 w-full h-15 flex justify-between">
        <div className=" ml-10 flex items-center justify-center">
          <Link href="/">
            <h1 className="text-white font-bold ">Invoice Generator</h1>
          </Link>
        </div>
        <ul className="  text-white font-bold flex gap-5 justify-center items-center mr-10 ">
          <li className="hover:text-blue-300 hover:text-xl hover:border-b-3 border-blue-600">
            <Link href="/">home</Link>
          </li>
          <li className="hover:text-blue-300 hover:text-xl hover:border-b-3 border-blue-600">
            <Link href="/invoices">invoices</Link>
          </li>
          <li className="hover:text-blue-300 hover:text-xl hover:border-b-3 border-blue-600">
            <Link href="/clients">clients</Link>
          </li>
          <li className="hover:text-blue-300 hover:text-xl hover:border-b-3 border-blue-600">
            <Link href="/settings">sttings</Link>
          </li>
          <li>
            <SignedIn>
              <UserButton></UserButton>
            </SignedIn>
          </li>
        </ul>
      </nav>
    </>
  );
}
