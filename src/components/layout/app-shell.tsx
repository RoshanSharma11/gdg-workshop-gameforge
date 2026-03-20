import { Navbar } from "@/components/layout/navbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen text-zinc-100">
      <Navbar />
      <main className="relative mx-auto w-full max-w-350 px-5 py-8 sm:px-8">{children}</main>
    </div>
  );
}
