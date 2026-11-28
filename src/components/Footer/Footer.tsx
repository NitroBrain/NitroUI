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
              ? "sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-[minmax(240px,1.6fr)]"
              : "",
            align === "center" ? "text-center" : "text-left"
          )}
        >
          {(brand || description || socials.length > 0) && (
            <div className="w-full">
              {brand && (
                <div className="text-base font-medium tracking-tight">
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
                        rounded-lg
                        border border-line bg-inset
                        text-fg-subtle shadow-highlight
                        transition-colors
                        hover:border-line-strong
                        hover:text-fg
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
              <h2 className="ui-caption">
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
              font-mono text-xs text-fg-subtle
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
