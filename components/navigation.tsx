"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Swords, Wallet, Menu } from "lucide-react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { LayoutWrapper } from "@/components/layout-wrapper";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navigation() {
  const pathname = usePathname();
  const { user, connectWallet, battles } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const liveBattles = battles.filter((b) => b.status === "In Progress").length;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/arena", label: "Arena" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/models", label: "Models" },
    { href: "/history", label: "History" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-neutral-800 dark:bg-neutral-950/95 dark:supports-[backdrop-filter]:bg-neutral-950/60">
      <LayoutWrapper>
        <div className="flex h-16 items-center justify-between">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Swords className="h-6 w-6" />
            <span className="font-bold">
              Sui Arena
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-neutral-900 dark:hover:text-neutral-50 ${
                  pathname === link.href
                    ? "text-neutral-900 dark:text-neutral-50 font-medium"
                    : "text-neutral-600 dark:text-neutral-400"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {isHydrated && (
              <Badge variant="secondary" className="hidden sm:inline-flex">
                Live Battles: {liveBattles}
              </Badge>
            )}

            {/* Mobile Menu */}
            <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="md:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {navLinks.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href} onClick={() => setIsMenuOpen(false)}>
                      {link.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Wallet Button */}
            {user.connected ? (
              <Button variant="default" size="sm" className="bg-green-600 hover:bg-green-700">
                <Wallet className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">{user.address}</span>
              </Button>
            ) : (
              <Button variant="outline" size="sm" onClick={connectWallet}>
                <Wallet className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Connect Wallet</span>
              </Button>
            )}
          </div>
        </div>
      </LayoutWrapper>
    </header>
  );
}
