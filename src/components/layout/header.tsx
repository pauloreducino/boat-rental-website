"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, Anchor, User, LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

function MobileMenuPortal({
  children,
  open,
}: {
  children: React.ReactNode;
  open: boolean;
}) {
  const canUseDOM = typeof window !== "undefined";
  const container = useMemo(() => {
    if (!canUseDOM) return null;
    const el = document.createElement("div");
    el.setAttribute("id", "mobile-menu-portal");
    return el;
  }, [canUseDOM]);

  useEffect(() => {
    if (!canUseDOM || !container) return;
    document.body.appendChild(container);
    return () => {
      try {
        document.body.removeChild(container);
      } catch {}
    };
  }, [canUseDOM, container]);

  // Bloqueia scroll do body quando aberto
  useEffect(() => {
    if (!canUseDOM) return;
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [canUseDOM, open]);

  if (!canUseDOM || !container) return null;
  return createPortal(children, container);
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const navigation = [
    { name: "Início", href: "/" },
    { name: "Frota", href: "/fleet" },
    { name: "Sobre", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Contato", href: "/contact" },
  ];

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2 group">
            <Anchor
              className="h-8 w-8 text-primary transition-transform group-hover:scale-110"
              aria-hidden="true"
            />
            <span className="text-xl font-bold">Boat Rental</span>
          </Link>
        </div>

        <div className="flex lg:hidden gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-label="Abrir menu principal"
            aria-controls="mobile-menu-panel"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-4 items-center">
          <ThemeToggle />
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                aria-expanded={userMenuOpen}
                aria-label="Menu do usuário"
              >
                <User className="h-5 w-5" />
                <span>{user?.name}</span>
              </button>

              {userMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setUserMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 rounded-lg border border-border bg-background shadow-lg z-20">
                    <div className="p-2">
                      <Link
                        href="/dashboard"
                        className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        Minhas Reservas
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        Sair
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Button variant="outline" asChild>
                <Link href="/login">Entrar</Link>
              </Button>
              <Button asChild>
                <Link href="/fleet">Reservar Agora</Link>
              </Button>
            </>
          )}
        </div>
      </nav>

      {/* MENU MOBILE via PORTAL (garante visibilidade acima de tudo) */}
      {mobileMenuOpen && (
        <MobileMenuPortal open={mobileMenuOpen}>
          <div className="lg:hidden" role="dialog" aria-modal="true">
            {/* Overlay — z bem alto */}
            <div
              className="fixed inset-0 z-[100] bg-black/40"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Painel lateral — ainda mais alto que o overlay */}
            <div
              id="mobile-menu-panel"
              className="fixed inset-y-0 right-0 z-[110] w-full overflow-y-auto bg-background px-4 py-4 sm:max-w-sm sm:ring-1 sm:ring-border transition-transform duration-300"
            >
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="-m-1.5 p-1.5 flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Anchor className="h-8 w-8 text-primary" aria-hidden="true" />
                  <span className="text-xl font-bold">Boat Rental</span>
                </Link>
                <button
                  type="button"
                  className="-m-2.5 rounded-md p-2.5 text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Fechar menu"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-border">
                  <div className="space-y-2 py-6">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-foreground hover:bg-muted"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>

                  <div className="py-6 space-y-2">
                    {isAuthenticated ? (
                      <>
                        <div className="px-3 py-2 text-sm text-muted-foreground">
                          Olá, {user?.name}
                        </div>
                        <Link
                          href="/dashboard"
                          className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-foreground hover:bg-muted"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Minhas Reservas
                        </Link>
                        <button
                          onClick={() => {
                            handleLogout();
                          }}
                          className="-mx-3 w-full text-left block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-foreground hover:bg-muted"
                        >
                          Sair
                        </button>
                      </>
                    ) : (
                      <>
                        <Button
                          variant="outline"
                          asChild
                          className="w-full bg-transparent"
                        >
                          <Link
                            href="/login"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Entrar
                          </Link>
                        </Button>
                        <Button asChild className="w-full">
                          <Link
                            href="/fleet"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Reservar Agora
                          </Link>
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MobileMenuPortal>
      )}
    </header>
  );
}
