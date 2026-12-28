import { ArrowUpRight, Compass, FileCheck2, Globe, GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { LOCAL_EXAMS, LOCAL_PORTALS, LOCAL_SERVICES } from "@/data/services";
import { COMMAND_PALETTE_EVENT } from "@/lib/command";

export function CommandPalette() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(COMMAND_PALETTE_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(COMMAND_PALETTE_EVENT, onOpenEvent);
    };
  }, []);

  function navigateTo(href: string) {
    setOpen(false);
    navigate(href);
  }

  function openExternal(url: string) {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Quick Portal & Service Finder"
      description="Search NetGuru digital services, official government portals, and entrance exams."
      className="border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-2xl sm:max-w-xl"
    >
      <CommandInput placeholder="Search MP Online, SSC, JEE Main, MPTAAS, e-Pravesh..." />
      <CommandList className="max-h-[380px] p-1">
        <CommandEmpty className="py-8 text-center text-sm text-[var(--muted-foreground)]">
          No matching services, portals, or exams found.
        </CommandEmpty>

        <CommandGroup heading="Pages">
          {[
            { label: "Home Overview", href: "/" },
            { label: "All 7 Service Verticals", href: "/services" },
            { label: "Verified Government Portals", href: "/government-forms" },
            { label: "Entrance Examinations Directory", href: "/entrance-exams" },
            { label: "About NetGuru", href: "/about" },
            { label: "Contact Service Desk", href: "/contact" },
          ].map((page) => (
            <CommandItem
              key={page.href}
              value={`page ${page.label}`}
              onSelect={() => navigateTo(page.href)}
              className="cursor-pointer rounded-lg aria-selected:bg-[var(--muted)] aria-selected:text-[var(--foreground)]"
            >
              <Compass className="h-4 w-4 text-[var(--accent)]" />
              <span>{page.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Digital Services">
          {LOCAL_SERVICES.map((service) => (
            <CommandItem
              key={service.id}
              value={`${service.name} ${service.category}`}
              onSelect={() =>
                navigateTo(`/services?category=${encodeURIComponent(service.category_slug)}`)
              }
              className="cursor-pointer rounded-lg aria-selected:bg-[var(--muted)] aria-selected:text-[var(--foreground)]"
            >
              <FileCheck2 className="h-4 w-4 text-[var(--accent)]" />
              <div className="flex flex-1 items-center justify-between gap-2">
                <span className="truncate">{service.name}</span>
                <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                  {service.category}
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Verified Official Portals">
          {LOCAL_PORTALS.map((portal) => (
            <CommandItem
              key={portal.id}
              value={`${portal.name} ${portal.short_name} ${portal.official_url}`}
              onSelect={() => openExternal(portal.official_url)}
              className="cursor-pointer rounded-lg aria-selected:bg-[var(--muted)] aria-selected:text-[var(--foreground)]"
            >
              <Globe className="h-4 w-4 text-[var(--accent)]" />
              <div className="flex flex-1 items-center justify-between gap-2">
                <span className="truncate">{portal.name}</span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[var(--foreground)]">
                  {portal.short_name}
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Entrance Examinations">
          {LOCAL_EXAMS.map((exam) => (
            <CommandItem
              key={exam.id}
              value={`${exam.name} ${exam.short_name} ${exam.conducting_body}`}
              onSelect={() => navigateTo("/entrance-exams")}
              className="cursor-pointer rounded-lg aria-selected:bg-[var(--muted)] aria-selected:text-[var(--foreground)]"
            >
              <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
              <div className="flex flex-1 items-center justify-between gap-2">
                <span className="truncate">{exam.name}</span>
                <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                  {exam.level}
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
