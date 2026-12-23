import { Abas } from "./telas/Abas";
import { Apresentacao } from "./telas/Apresentacao";
import { Aviso } from "./telas/Aviso";
import { Cabecalho } from "./telas/Cabecalho";
import { Casos } from "./telas/Casos";
import { TextosProntos } from "./telas/TextosProntos";
import { useMediador } from "./useMediador";

export default function App() {
  const m = useMediador();

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-gray-900 font-sans antialiased pb-20 selection:bg-blue-200">
      <Aviso m={m} />
      <Cabecalho m={m} />
      <Apresentacao m={m} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Abas m={m} />
        {m.activeTab === "mediator" ? <Casos m={m} /> : <TextosProntos m={m} />}
      </main>
    </div>
  );
}
