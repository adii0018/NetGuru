import "./aperture-about-card.css";

import { ArrowUpRight, Phone } from "lucide-react";
import { type CSSProperties, useId, useState } from "react";
import { Link } from "react-router-dom";

import type { ImportantPortalLink } from "@/data/importantLinks";
import { SHOP_DETAILS } from "@/lib/constants";

export type AperturePalette = "rose" | "mineral" | "apricot";

const PALETTES: Record<
  AperturePalette,
  { paper: string; ink: string; accent: string; eyes: string }
> = {
  rose: {
    paper: "#F7ECEA",
    ink: "#30231F",
    accent: "#664949",
    eyes: "38%",
  },
  mineral: {
    paper: "#E9F0F3",
    ink: "#1F2A2C",
    accent: "#425966",
    eyes: "36%",
  },
  apricot: {
    paper: "#F7EEE2",
    ink: "#32291E",
    accent: "#675544",
    eyes: "35%",
  },
};

export interface ApertureAboutCardProps {
  title: string;
  byline: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
  palette: AperturePalette;
  links: ImportantPortalLink[];
  forceExpanded?: boolean;
}

/**
 * Exact React + CSS replica of https://aperture-about-card.framer.website/
 * tailored to hold NetGuru's verified official portal links inside the
 * Services & Important Links section.
 */
export function ApertureAboutCard({
  title,
  byline,
  bio,
  imageSrc,
  imageAlt,
  palette,
  links,
  forceExpanded = false,
}: ApertureAboutCardProps) {
  const panelId = useId();
  const [hovered, setHovered] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);

  const isExpanded = forceExpanded || pinnedOpen || hovered;
  const theme = PALETTES[palette];

  const cardVars = {
    "--aa-paper": theme.paper,
    "--aa-ink": theme.ink,
    "--aa-accent": theme.accent,
    "--aa-eyes": theme.eyes,
  } as CSSProperties;

  return (
    <div
      data-aperture-about=""
      data-expanded={isExpanded ? "true" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ ...cardVars, width: "100%", maxWidth: 352 }}
    >
      <div className="aa-sheet">
        <button
          type="button"
          className="aa-trigger"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => setPinnedOpen((prev) => !prev)}
        >
          <span className="aa-mat">
            <span className="aa-window">
              <img src={imageSrc} alt={imageAlt} className="aa-portrait" loading="lazy" />
              <span className="aa-mark" aria-hidden="true">
                <span className="aa-stroke aa-horizontal" />
                <span className="aa-stroke aa-vertical" />
              </span>
            </span>
          </span>

          <span className="aa-label">
            <span className="aa-name">{title}</span>
            <span className="aa-byline">{byline}</span>
          </span>
        </button>

        <div id={panelId} className="aa-panel" aria-hidden={!isExpanded}>
          <div className="aa-clip">
            <div className="aa-details">
              <p className="aa-bio">{bio}</p>

              <ul className="aa-links">
                {links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aa-link-item"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[12.5px] font-semibold leading-snug">
                          {link.label}
                        </span>
                        <span
                          className="block truncate font-mono text-[10.5px]"
                          style={{ color: "var(--aa-accent)" }}
                        >
                          {link.domain}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="aa-footer">
                <Link to="/important-links" className="aa-save">
                  <span className="aa-file" aria-hidden="true">
                    <i>
                      <b />
                    </i>
                    <i />
                  </span>
                  <span>All portals</span>
                </Link>

                <a
                  href={SHOP_DETAILS.phoneHref}
                  className="aa-work"
                  data-icon-only="true"
                  aria-label={`Call ${SHOP_DETAILS.phoneDisplay}`}
                  title={`Call ${SHOP_DETAILS.phoneDisplay}`}
                >
                  <Phone className="h-[17px] w-[17px]" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
