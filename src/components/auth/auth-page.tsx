import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";

export function AuthPage({ children }: { children: React.ReactNode }) {
  return <>
    <PublicHeader />
    <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
      {children}
    </main>
    <PublicFooter />
  </>;
}
