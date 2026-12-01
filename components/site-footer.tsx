import Link from "next/link";
import Image from "next/image";
import { Linkedin, Mail } from "lucide-react";
import { CONTACT } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-background/60">
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-12 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image src="/torrus-logo.png" alt="Torrus" width={180} height={120} className="h-12 w-auto" />
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            Attack Driven Security. Pentesting y auditorías ofensivas para
            organizaciones que quieren saber qué tan seguras están realmente.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Empresa</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/#servicios" className="hover:text-foreground">Servicios</Link></li>
            <li><Link href="/#metodologia" className="hover:text-foreground">Metodología</Link></li>
            <li><Link href="/#nosotros" className="hover:text-foreground">Nosotros</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Contacto</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> {CONTACT.email}</li>
            <li>{CONTACT.phone}</li>
            <li>{CONTACT.city}</li>
            <li className="flex items-center gap-2 pt-1"><Linkedin className="h-3.5 w-3.5" /> LinkedIn</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>Torrus © {new Date().getFullYear()} — Attack Driven Security</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">Política de Privacidad</a>
            <a href="#" className="hover:text-foreground">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
