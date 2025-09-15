import { Header } from "./components/Header/Header";
import { Problem } from "./components/Problem/Problem";
import { Aptos } from "./components/Aptos/Aptos";
import { ProcedureBenefits } from "./components/ProcedureBenefits/ProcedureBenefits";
import { HeroText } from "./components/HeroText/HeroText";

function App() {
  return (
    <>
      <Header />
      <main>
        <Problem />
        <Aptos />
        <ProcedureBenefits />
        <HeroText />
      </main>
    </>
  );
}

export default App;
