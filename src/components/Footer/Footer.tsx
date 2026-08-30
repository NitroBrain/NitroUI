import React from "react";
import type { FooterProps } from "./Footer.types";
import clsx from "clsx";
import { variantStyles } from "./Footer.variants";

const Footer: React.FC<FooterProps> = ({
  brand,
  description,
  sections = [],
  socials = [],
  copyright,
  bottomLinks = [],
  variant = "default",
  align = "left",
  className = "",
  children,
}) => {
  return (
    <footer className={clsx("w-full", variantStyles[variant], className)}>
      <div className="mx-auto w-full max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div
          className={clsx(
            "grid gap-10",
            sections.length
              ? "lg:grid-cols-[minmax(220px,1.4fr)_repeat(auto-fit,minmax(140px,1fr))]"
              : "",
            align === "center" ? "text-center" : "text-left"
          )}
        >
          {(brand || description || socials.length > 0) && (
            <div className="w-full">
              {brand && (
                <div className="text-base font-semibold tracking-tight">
                  {brand}
                </div>
              )}

              {description && (
                <p className="max-w-sm mt-3 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              )}

              {socials.length > 0 && (
                <div
                  className={clsx(
                    "mt-5 flex gap-3",
                    align === "center" ? "justify-center" : ""
                  )}
                >
                  {socials.map((social) => (
                    <a
                      key={social.href}
                      href={social.href}
                      aria-label={social.label}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        social.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="
                        inline-flex h-8 w-8 items-center justify-center
                        rounded-full
                        text-muted-foreground
                        transition-colors
                        hover:bg-muted
                        hover:text-foreground
                        border
                      "
                    >
                      {social.icon ?? social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {sections.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="text-sm font-medium tracking-tight">
                {section.title}
              </h2>

              <ul className="mt-4 space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="
                        text-sm text-muted-foreground
                        transition-colors
                        hover:text-foreground
                      "
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {children && <div className="mt-10">{children}</div>}

        {(copyright || bottomLinks.length > 0) && (
          <div
            className="
              mt-10 flex flex-col gap-4
              border-t border-border
              pt-6
              text-sm text-muted-foreground
              md:flex-row md:items-center md:justify-between
            "
          >
            {copyright && <p>{copyright}</p>}

            {bottomLinks.length > 0 && (
              <nav className="flex flex-wrap gap-x-5 gap-y-2">
                {bottomLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;
