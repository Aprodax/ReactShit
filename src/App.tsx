//import { useState } from "react";
import { Navbar } from "@/FSD/shared/Navbar";
import { Outlet } from "react-router";
import reactLogo from "@/assets/react.svg"

export default function App() {
  //const [count, setCount] = useState<number>(0); // useState typé: un nombre

  return (
    <div>
    <Navbar logo={reactLogo} title="MON SITE INTERNET" pages={['Home', 'Profile', 'Contact']} />
    <main>
      <Outlet />
    </main>
    </div>
  );
}
