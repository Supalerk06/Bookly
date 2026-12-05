import { Outlet, useNavigation } from "react-router";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export function RootLayout() {
  const navigation = useNavigation();
  const isNavigating = navigation.state !== "idle";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {isNavigating ? (
        <div className="h-0.5 w-full bg-primary" aria-hidden="true" />
      ) : null}
      <main
        className={`flex-1 flex flex-col transition-opacity duration-state-change ${
          isNavigating ? "opacity-60" : ""
        }`.trim()}
        aria-busy={isNavigating}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
