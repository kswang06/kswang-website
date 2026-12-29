import Link from "next/link";
import portfolio from "./portfolio.module.css";

export default function NotFound() {
  return (
    <main className={`${portfolio.portfolioRoot} font-sans`}>
      <div className={`${portfolio.paper} min-h-svh`}>
        <div className={`${portfolio.chapter} mx-auto max-w-6xl px-6 sm:px-10`}>
          <h1 className={portfolio.heading}>Page not found</h1>
          <Link href="/" className={`${portfolio.link} ${portfolio.paperAction} mt-5`}>
            Back to the portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
