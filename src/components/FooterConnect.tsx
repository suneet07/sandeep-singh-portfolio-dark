"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence, motion, useIsPresent, useMotionValue, useReducedMotion,
  useSpring, useTransform, type MotionValue,
} from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { whatsappIconPath } from "./whatsapp-icon";

const email = "info@letsdigitalmarketing.com";

type Channel = {
  label: string;
  href: string;
  color: string;
  position: [left: number, top: number];
  size: number;
  depth: number;
} & ({ icon: ReactNode; iconSrc?: never } | { iconSrc: string; icon?: never });

const channels: Channel[] = [
  {
    label: "WhatsApp",
    href: "https://wa.me/918510004776",
    color: "text-[#86c7ff]",
    position: [73, 65], size: 23, depth: 5,
    icon: <path fill="currentColor" stroke="none" d={whatsappIconPath} />,
  },
  {
    label: "Contact us",
    href: "/contact",
    color: "text-[#a8c5ff]",
    position: [47, 52], size: 19, depth: 3,
    icon: <><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 9h8m-8 3h5" /></>,
  },
  {
    label: "Email",
    href: `mailto:${email}`,
    color: "text-[#b8e1ff]",
    position: [20, 34], size: 17, depth: -3,
    icon: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
  },
  {
    label: "Call",
    href: "tel:+918510004776",
    color: "text-[#74d6ff]",
    position: [29, 75], size: 15, depth: 4,
    icon: <path d="M8 4 5 5c-2 5 8 15 13 14l2-3-4-3-2 2a12 12 0 0 1-5-5l2-2Z" />,
  },
  {
    label: "Gmail",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
    color: "text-[#91c7ff]",
    position: [80, 24], size: 26, depth: -5,
    iconSrc: "/connect-gmail.png",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/sksingh0735/",
    color: "text-[#3984ff]",
    position: [52, 83], size: 19, depth: -4,
    icon: <path fill="currentColor" stroke="none" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />,
  },
  {
    label: "LinkedIn",
    href: "https://in.linkedin.com/in/ldmsandeep",
    color: "text-[#69baff]",
    position: [46, 19], size: 20, depth: 5,
    iconSrc: "/connect-linkedin.png",
  },
];

function ContactIcon({ channel, index, pointerX, pointerY, reduced, onNavigate }: {
  channel: Channel;
  index: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  reduced: boolean;
  onNavigate: () => void;
}) {
  const { label, href, icon, iconSrc, color, position, size, depth } = channel;
  const x = useTransform(pointerX, (value) => value * depth);
  const y = useTransform(pointerY, (value) => value * depth);
  const className = "group grid size-9 place-items-center rounded-lg outline-offset-2 focus-visible:outline-2 focus-visible:outline-blue-200";
  const content = (
    <motion.span
      animate={reduced ? undefined : {
        x: [0, depth > 0 ? 1 : -1, 0],
        y: [0, -3, 3, 0],
        rotate: [0, depth > 0 ? 4 : -4, 0],
      }}
      transition={{ duration: 3.7 + index * 0.41, delay: index * 0.17, ease: "easeInOut", repeat: Infinity }}
      className="grid place-items-center drop-shadow-[0_1px_2px_#000c] [&>*]:motion-safe:transition-transform [&>*]:motion-safe:group-hover:-translate-y-0.5 [&>*]:motion-safe:group-hover:scale-115 [&>*]:motion-safe:group-focus-visible:scale-115"
    >
      {iconSrc ? (
        <Image src={iconSrc} alt="" width={size} height={size} unoptimized className="grayscale" />
      ) : (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={color}>
          {icon}
        </svg>
      )}
    </motion.span>
  );

  return (
    <motion.li className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${position[0]}%`, top: `${position[1]}%`, x: reduced ? 0 : x, y: reduced ? 0 : y }}>
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.72, y: 5 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.24, delay: reduced ? 0 : index * 0.055, ease: "easeOut" }}
      >
        {href.startsWith("/") ? (
          <Link href={href} aria-label={label} title={label} className={className} onClick={onNavigate}>{content}</Link>
        ) : (
          <a href={href} aria-label={label} title={label} className={className}>{content}</a>
        )}
      </motion.div>
    </motion.li>
  );
}

function ConnectPanel({ reduced, onNavigate }: { reduced: boolean; onNavigate: () => void }) {
  const present = useIsPresent();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const pointerX = useSpring(x, { stiffness: 160, damping: 23 });
  const pointerY = useSpring(y, { stiffness: 160, damping: 23 });

  return (
    <motion.div
      data-connect-visible=""
      inert={!present}
      initial={reduced ? false : { opacity: 0, scale: 0.94, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 5 }}
      transition={{ duration: reduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
        x.set(Math.max(-1, Math.min(1, 2 * (event.clientX - left) / width - 1)));
        y.set(Math.max(-1, Math.min(1, 2 * (event.clientY - top) / height - 1)));
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="relative h-[165px] origin-bottom"
    >
      <ul aria-label="Contact options" className="absolute inset-0">
        {channels.map((channel, index) => (
          <ContactIcon key={channel.label} {...{ channel, index, pointerX, pointerY, reduced, onNavigate }} />
        ))}
      </ul>
    </motion.div>
  );
}

export default function FooterConnect() {
  const [visibility, setVisibility] = useState<"closed" | "preview" | "pinned">("closed");
  const open = visibility !== "closed";
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerInside = useRef(false);
  const restoringFocus = useRef(false);
  const panelId = useId();
  const reduced = useReducedMotion() === true;

  function cancelClose() {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      if (!pointerInside.current && !root.current?.contains(document.activeElement)) {
        setVisibility((value) => value === "preview" ? "closed" : value);
      }
    }, 150);
  }

  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        setVisibility("closed");
      }
    }

    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setVisibility("closed");
      if (root.current?.contains(document.activeElement)) {
        restoringFocus.current = true;
        button.current?.focus();
        restoringFocus.current = false;
      }
    }

    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative mt-2 max-w-md"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          pointerInside.current = true;
          cancelClose();
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          pointerInside.current = false;
          scheduleClose();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) scheduleClose();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            setVisibility((value) => value === "closed" ? "preview" : value);
          }
        }}
        onFocus={() => {
          if (!restoringFocus.current) {
            setVisibility((value) => value === "closed" ? "preview" : value);
          }
        }}
        onClick={() => setVisibility((value) => value === "pinned" ? "closed" : "pinned")}
        className="inline-flex cursor-pointer items-center rounded-full bg-[#d5eaff] px-6 py-3 text-sm font-semibold text-[#0b2749] transition-colors hover:bg-[#edf6ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Let’s connect
      </button>

      <div id={panelId} className="absolute bottom-full left-0 z-20 w-[245px] max-w-full pb-2" style={{ pointerEvents: open ? "auto" : "none" }}>
        <AnimatePresence>
          {open && <ConnectPanel reduced={reduced} onNavigate={() => setVisibility("closed")} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
