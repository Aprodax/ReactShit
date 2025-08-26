import { useState } from "react";

type Props = {
  title: string;        // on déclare clairement le contrat des props
};

export default function App({ title }: Props) {
  const [count, setCount] = useState<number>(0); // useState typé: un nombre

  return (
    <main>
      <h1>{title}</h1>
      <p>Compteur : {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
    </main>
  );
}
