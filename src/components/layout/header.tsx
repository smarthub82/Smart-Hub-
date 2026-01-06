"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#cases", label: "Cases" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const languages = [
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent> | React.MouseEvent<HTMLDivElement, MouseEvent>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  }

  const NavContent = () => (
    <>
        {navLinks.map((link) => (
            <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className="text-muted-foreground transition-colors hover:text-accent-foreground relative py-2 text-sm after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-gradient-to-r from-primary to-accent after:w-0 after:transition-all after:duration-300 hover:after:w-full"
            >
            {link.label}
            </a>
        ))}
    </>
  );

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/90 border-b border-border backdrop-blur-sm"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          SMART HUB
        </a>

        <nav className="hidden md:flex items-center gap-2">
            <Menubar className="border-none bg-transparent">
                <MenubarMenu>
                    <MenubarTrigger>Menu</MenubarTrigger>
                    <MenubarContent>
                        {navLinks.map(link => (
                            <MenubarItem key={link.href} asChild>
                                <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="cursor-pointer">{link.label}</a>
                            </MenubarItem>
                        ))}
                    </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                    <MenubarTrigger>
                        <Globe className="h-4 w-4" />
                    </MenubarTrigger>
                    <MenubarContent>
                        {languages.map(lang => (
                             <MenubarItem key={lang.code}>
                                {lang.label}
                            </MenubarItem>
                        ))}
                    </MenubarContent>
                </MenubarMenu>
            </Menubar>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="hidden md:flex rounded-full font-semibold text-white bg-gradient-to-r from-primary to-accent hover:scale-105 hover:shadow-lg hover:shadow-primary/30 transition-all"
          >
            Start a project
          </Button>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <div className="flex flex-col items-center justify-center h-full">
                <nav className="flex flex-col items-center gap-8 mb-8">
                    <NavContent />
                </nav>
                 <Button
                    size="sm"
                    className="rounded-full font-semibold text-white bg-gradient-to-r from-primary to-accent hover:scale-105 hover:shadow-lg hover:shadow-primary/30 transition-all"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Start a project
                  </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
