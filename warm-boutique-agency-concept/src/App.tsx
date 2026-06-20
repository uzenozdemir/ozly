import Home from "./Home";
import PaketBaslangic from "./PaketBaslangic";
import PaketKurumsal from "./PaketKurumsal";
import DemoBaslangic from "./DemoBaslangic";
import DemoProfesyonel from "./DemoProfesyonel";
import DemoKurumsal from "./DemoKurumsal";
import { useHashRoute } from "./shared";

export default function App() {
  const route = useHashRoute();

  const path = route.replace(/^#/, "").split("#")[0] || "/";

  let Page: React.ComponentType;
  if (path === "/paket/baslangic") {
    Page = PaketBaslangic;
  } else if (path === "/paket/kurumsal") {
    Page = PaketKurumsal;
  } else if (path === "/demo/baslangic") {
    Page = DemoBaslangic;
  } else if (path === "/demo/profesyonel") {
    Page = DemoProfesyonel;
  } else if (path === "/demo/kurumsal") {
    Page = DemoKurumsal;
  } else {
    Page = Home;
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Page />
    </div>
  );
}
