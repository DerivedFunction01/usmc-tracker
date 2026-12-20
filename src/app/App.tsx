import { useEffect, useState } from "react";
import {
  House, BookOpen, MapPin, Layers, ClipboardList, Search,
} from "lucide-react";
import { useHashRoute, useInitStore, type ViewKey } from "../core/ports";
import { PacksPanel } from "../views/PacksPanel";
import { Home } from "../views/Home";
import { Register } from "../views/Register";
import { Place } from "../views/Place";
import { Plates } from "../views/Plates";
import { Sessions } from "../views/Sessions";
import { Identify } from "../views/Identify";

const NAV: { key: ViewKey; label: string; icon: React.ReactNode }[] = [
  { key: "home", label: "Home", icon: <House size={15} /> },
  { key: "register", label: "Register", icon: <BookOpen size={15} /> },
  { key: "place", label: "Place", icon: <MapPin size={15} /> },
  { key: "plates", label: "Plates", icon: <Layers size={15} /> },
  { key: "sessions", label: "Sessions", icon: <ClipboardList size={15} /> },
  { key: "identify", label: "Identify", icon: <Search size={15} /> },
];

export function App() {
  const { view, param, navigate } = useHashRoute();
  const [operator, setOperator] = useState("");

  useEffect(() => {
    useInitStore();
  }, []);

  return (
    <div className="app">
      <header>
        <h1>EAF Inventory Tracker</h1>
        <nav>
          {NAV.map((entry) => (
            <button
              key={entry.key}
              className={view === entry.key ? "nav active" : "nav"}
              onClick={() => navigate(entry.key)}
            >
              {entry.icon} {entry.label}
            </button>
          ))}
        </nav>
      </header>
      <PacksPanel operator={operator} onOperator={setOperator} />
      <main>
        {view === "home" && <Home />}
        {view === "register" && <Register />}
        {view === "place" && (
          <Place
            selectedNodeId={param}
            onSelectNode={(id) => navigate("place", id)}
          />
        )}
        {view === "plates" && (
          <Plates
            selectedPlateId={param}
            onSelectPlate={(id) => navigate("plates", id)}
          />
        )}
        {view === "sessions" && (
          <Sessions
            operator={operator}
            selectedSessionId={param}
            onSelectSession={(id) => navigate("sessions", id)}
          />
        )}
        {view === "identify" && <Identify />}
      </main>
    </div>
  );
}
