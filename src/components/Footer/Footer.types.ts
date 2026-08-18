import type React from "react";

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterSocial {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

export interface FooterProps {
  brand?: React.ReactNode;
  description?: string;
  sections?: FooterSection[];
  socials?: FooterSocial[];
  copyright?: string;
  bottomLinks?: FooterLink[];
  variant?: "default" | "minimal" | "bordered" | "glass";
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}
