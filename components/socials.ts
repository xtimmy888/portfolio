import type { ComponentProps, ComponentType } from "react";
import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { DiscordIcon, FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/icons";

/**
 * Every social link on the site comes from this one list (hero, contact view, footer).
 * Links are set in data/profile.ts; an empty "" link is hidden automatically.
 */
type Social = { label: string; href: string; Icon: ComponentType<ComponentProps<"svg">> };

const ALL: Social[] = [
  { label: "GitHub", href: profile.socials.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: "Instagram", href: profile.socials.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: profile.socials.facebook, Icon: FacebookIcon },
  { label: "Discord", href: profile.socials.discord, Icon: DiscordIcon },
  { label: "Email", href: profile.socials.email, Icon: Mail },
];

export const SOCIALS = ALL.filter((s) => s.href !== "");

/** Same list minus email, for places that already show the email address. */
export const SOCIALS_NO_EMAIL = SOCIALS.filter((s) => s.label !== "Email");
