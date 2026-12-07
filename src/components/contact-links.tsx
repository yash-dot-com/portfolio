import { Mail } from "lucide-react";
import { Tooltip } from "radix-ui";

const githubContact = {
  label: "GitHub",
  href: "https://github.com/yash-dot-com",
  icon: <span className="contact-github-icon" aria-hidden="true" />,
};

const contacts = [
  {
    label: "Email",
    href: "mailto:ysonalekar02@gmail.com",
    icon: <Mail size={18} aria-hidden="true" />,
  },
  githubContact,
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yash-sonalekar/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M5.4 8.5H2V22h3.4V8.5ZM3.7 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM22 13.6c0-3.7-2-5.5-4.7-5.5-2.2 0-3.2 1.2-3.7 2V8.5h-3.4V22h3.4v-7.5c0-2 1.1-3 2.4-3s2.9.8 2.9 3V22H22v-8.4Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/HyperionXCF",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.59-6.64 7.59H.47l8.6-9.84L0 1.15h7.59l5.25 6.94Zm-1.29 19.5h2.04L6.49 3.24H4.3Z" />
      </svg>
    ),
  },
];

function ContactLink({ label, href, icon }: (typeof contacts)[number]) {
  return (
    <a
      className="contact-link back-link"
      href={href}
      target={label === "Email" ? undefined : "_blank"}
      rel={label === "Email" ? undefined : "noreferrer"}
      aria-label={label}
    >
      {icon}
    </a>
  );
}

export function GithubProfileLink() {
  return (
    <Tooltip.Provider delayDuration={250}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <a
            className="contact-link back-link"
            href={githubContact.href}
            target="_blank"
            rel="noreferrer"
            aria-label={githubContact.label}
          >
            {githubContact.icon}
          </a>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            className="contact-tooltip"
            sideOffset={6}
            collisionPadding={8}
          >
            More projects on GitHub
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

export function ContactLinks() {
  return (
    <nav className="contact-links" aria-label="Contact Yash">
      {contacts.map((contact) => (
        <ContactLink key={contact.href} {...contact} />
      ))}
    </nav>
  );
}
