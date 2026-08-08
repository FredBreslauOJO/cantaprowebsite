import { Metadata } from "next";
import TutorialClient from "./TutorialClient";

export const metadata: Metadata = {
  title: "Tutorial & Documentação | CANTA.PRO",
  description: "Aprenda a usar o CANTA.PRO: crie setlists, sincronize timecodes e domine o palco.",
};

export default function TutorialPage() {
  return <TutorialClient />;
}