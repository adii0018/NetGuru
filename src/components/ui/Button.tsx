import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

type ButtonVariant = "coral" | "teal" | "mint" | "pink" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  coral:
    "bg-[#F98E6E] text-[#0F4953] border border-[#F98E6E] hover:bg-[#f77d59] font-semibold shadow-[0_10px_24px_rgba(249,142,110,0.3)]",
  teal: "bg-[#0F4953] text-[#F9FCFB] border border-[#0F4953] hover:bg-[#0b3941] font-semibold shadow-[0_10px_24px_rgba(15,73,83,0.2)]",
  mint: "bg-[#CBF5EF] text-[#0F4953] border border-[#CBF5EF] hover:bg-[#b8efe7] font-semibold",
  pink: "bg-[#FFCFD2] text-[#0F4953] border border-[#FFCFD2] hover:bg-[#ffbec3] font-semibold",
  outline:
    "bg-[#F9FCFB] text-[#0F4953] border border-[#0F4953]/20 hover:border-[#0F4953] hover:bg-[#CBF5EF]/45 font-semibold",
  ghost: "text-[#0F4953] hover:bg-[#CBF5EF]/50 font-medium",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-sm rounded-full",
  md: "h-12 px-6 text-[15px] rounded-full",
  lg: "h-[54px] px-8 text-[15.5px] rounded-full",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 tracking-[-0.01em] whitespace-nowrap transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

export function Button(props: ButtonProps) {
  const { variant = "coral", size = "md", className, children, ...rest } = props;
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as Omit<LinkButtonProps, keyof BaseButtonProps>;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorRest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link to={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<NativeButtonProps, keyof BaseButtonProps>;
  return (
    <button type={buttonRest.type ?? "button"} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
