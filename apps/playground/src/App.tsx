import { useEffect, useState } from "react";
import { WizTab } from "@wizcommerce/ui";
import { OrderSummary } from "./OrderSummary";
import { Atoms } from "./Atoms";

type Page = "summary" | "atoms";

const readPage = (): Page => (window.location.hash === "#/atoms" ? "atoms" : "summary");

export function App() {
  const [page, setPage] = useState<Page>(readPage);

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
        </nav>
      </header>
      <main>{page === "summary" ? <OrderSummary /> : <Atoms />}</main>
    </div>
  );
}
