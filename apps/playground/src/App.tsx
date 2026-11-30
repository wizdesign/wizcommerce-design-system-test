import { useEffect, useState } from "react";
import { WizTab } from "@wizcommerce/ui";
import { OrderSummary } from "./OrderSummary";
import { Atoms } from "./Atoms";

type Theme = "light" | "dark";
type Page = "summary" | "atoms";

const readPage = (): Page => (window.location.hash === "#/atoms" ? "atoms" : "summary");

export function App() {
  const [theme, setTheme] = useState<Theme>(() => (new URLSearchParams(location.search).get("theme") === "dark" ? "dark" : "light"));
  const [page, setPage] = useState<Page>(readPage);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    const onHash = () => setPage(readPage());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="shell">
      <header className="topbar">
        <h1 className="brand wc-display-xs-medium">WizCommerce UI</h1>
        <nav className="row" aria-label="Playground">
          <div className="tablist" role="tablist" aria-label="Page">
            {(["summary", "atoms"] as const).map((p) => (
              <WizTab
                key={p}
                variant="underline"
                selected={page === p}
                tabIndex={page === p ? 0 : -1}
                onClick={() => (window.location.hash = p === "atoms" ? "#/atoms" : "#/")}
              >
                {p === "summary" ? "Order summary" : "Atoms"}
              </WizTab>
            ))}
          </div>
          <div className="segmentGroup" role="group" aria-label="Theme">
            {(["light", "dark"] as const).map((t) => (
              <WizTab key={t} role="button" variant="segment-small" selected={theme === t} onClick={() => setTheme(t)}>
                {t === "light" ? "Light" : "Dark"}
              </WizTab>
            ))}
          </div>
        </nav>
      </header>
      <main>{page === "summary" ? <OrderSummary /> : <Atoms />}</main>
    </div>
  );
}
