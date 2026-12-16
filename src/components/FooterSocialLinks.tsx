import { whatsappIconPath } from "./whatsapp-icon";

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/sksingh0735/",
    icon: <path fill="#58a6ff" d="M14 24V13h3l.5-4H14V6.5C14 5.4 14.3 5 15.6 5H18V1.4C17.6 1.2 16.4 1 14.8 1 11.6 1 9.5 3 9.5 6.6V9H6v4h3.5v11Z" />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ldmsandeep/",
    icon: (
      <g fill="none" stroke="#96c8ff" strokeWidth="2">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.7" cy="6.5" r="1.2" fill="#96c8ff" stroke="none" />
      </g>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://in.linkedin.com/in/ldmsandeep",
    icon: (
      <>
        <rect x="1" y="1" width="22" height="22" rx="2" fill="#0a66c2" />
        <path fill="#fff" d="M5 9h3v10H5zm1.5-4.7a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM10 9h2.9v1.4h.1a3.2 3.2 0 0 1 2.8-1.6c3 0 3.5 2 3.5 4.4V19h-3v-5.1c0-1.2 0-2.6-1.6-2.6S13 12.5 13 13.8V19h-3z" />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@ldmarketing76/shorts",
    icon: (
      <>
        <path fill="#4598ec" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z" />
        <path fill="#fff" d="m9.6 15.6 6.2-3.6-6.2-3.6z" />
      </>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/918826423398",
    icon: <path fill="#77bdff" d={whatsappIconPath} />,
  },
];

export default function FooterSocialLinks() {
  return (
    <nav aria-label="Social media" className="flex flex-wrap items-center gap-1">
      {socials.map(({ label, href, icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          className="grid size-11 place-items-center hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 drop-shadow-[0_1px_2px_#0008]">
            {icon}
          </svg>
        </a>
      ))}
    </nav>
  );
}
