import type { SVGProps } from "react";
import type { SkillIcon } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type IconProps = SVGProps<SVGSVGElement>;

export function PythonIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
      <defs>
        <linearGradient id="py-blue" x1="4" y1="3" x2="15" y2="16" gradientUnits="userSpaceOnUse">
          <stop stopColor="#53A7E8" />
          <stop offset="1" stopColor="#3676B8" />
        </linearGradient>
        <linearGradient id="py-yellow" x1="9" y1="8" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE873" />
          <stop offset="1" stopColor="#FFC93C" />
        </linearGradient>
      </defs>
      <path
        d="M11.9 2.5c-2.6 0-4.4.9-4.4 2.6v2h4.6v.7H5.9c-1.8 0-3.4 1.3-3.4 4.2s1.5 4.2 3.3 4.2h1.9v-2.6c0-2 1.6-3.6 3.6-3.6h4.5c1.5 0 2.7-1.2 2.7-2.7V5.1c0-1.7-1.8-2.6-4.3-2.6h-2.3Zm-2.1 1.7a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
        fill="url(#py-blue)"
      />
      <path
        d="M12.1 21.5c2.6 0 4.4-.9 4.4-2.6v-2h-4.6v-.7h6.2c1.8 0 3.4-1.3 3.4-4.2s-1.5-4.2-3.3-4.2h-1.9v2.6c0 2-1.6 3.6-3.6 3.6H8.2c-1.5 0-2.7 1.2-2.7 2.7v2.2c0 1.7 1.8 2.6 4.3 2.6h2.3Zm2.1-1.7a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
        fill="url(#py-yellow)"
      />
    </svg>
  );
}

export function JavaScriptIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path
        d="M18.6 17.5c-.16-.99-.8-1.82-2.72-2.6-.66-.31-1.4-.53-1.62-1.03-.08-.3-.1-.46-.04-.64.13-.58.83-.76 1.37-.6.35.11.68.38.88.82l1.59-1.02c-.24-.38-.37-.54-.53-.7-.57-.64-1.33-.97-2.56-.94l-.64.08c-.61.15-1.19.48-1.55.91-1.03 1.17-.73 3.2.52 4.05 1.23.92 3.04 1.12 3.27 2 .21 1.05-.79 1.4-1.78 1.27-.73-.16-1.14-.53-1.58-1.21l-1.66.95c.19.44.41.63.73 1 1.58 1.6 5.51 1.51 6.22-.9.03-.09.13-.64.1-1.44Zm-8.1-6.55H8.46v5.25c0 1.11.06 2.14-.12 2.45-.3.62-1.07.54-1.42.43-.36-.18-.54-.42-.75-.77l-1.65 1.02c.28.57.68 1.06 1.2 1.37.77.46 1.81.61 2.9.37.71-.21 1.32-.63 1.64-1.28.46-.84.36-1.87.36-3.03V10.95Z"
        fill="#0B0D12"
      />
    </svg>
  );
}

export function ReactIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="-11.5 -10.23 23 20.46" className={className} fill="none" {...props}>
      <circle r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

export function HtmlIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <path
        fill="#E44D26"
        d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"
      />
    </svg>
  );
}

export function CssIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <path
        fill="#2965F1"
        d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"
      />
    </svg>
  );
}

export function BootstrapIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <defs>
        <linearGradient id="bs-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9013FE" />
          <stop offset="1" stopColor="#6E43C0" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="url(#bs-grad)" />
      <path
        fill="#fff"
        d="M11.55 11.02H9.84V8.27h2c1.08 0 1.7.48 1.7 1.35 0 .93-.71 1.4-1.99 1.4Zm.3 1.1H9.84v3.1h2.07c1.35 0 2.07-.54 2.07-1.56 0-1.02-.74-1.54-2.13-1.54Zm3.55 1.56c0-1.39-.95-2.12-2.58-2.12 1.53-.24 2.29-1.09 2.29-2.56 0-1.92-1.28-2.91-3.85-2.95H7.2v10.63h3.96c2.52 0 4.24-1.05 4.24-3Z"
      />
    </svg>
  );
}

export function NodeIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <path
        d="M12 1.7 20.9 6.85v10.3L12 22.3l-8.9-5.15V6.85L12 1.7Z"
        fill="#539E43"
      />
      <path
        d="M12 3.5 19.3 7.72v8.56L12 20.5l-7.3-4.22V7.72L12 3.5Z"
        fill="#0B120C"
        fillOpacity="0.18"
      />
      <text
        x="12"
        y="14.4"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.4"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-0.2"
      >
        JS
      </text>
    </svg>
  );
}

export function ExpressIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#FFFFFF" fillOpacity="0.08" stroke="#FFFFFF" strokeOpacity="0.18" />
      <path d="M5.5 16.5h13" stroke="#A5B4FC" strokeWidth="1" strokeLinecap="round" />
      <text
        x="12"
        y="14"
        textAnchor="middle"
        fill="#F4F5F9"
        fontSize="9.5"
        fontWeight="700"
        fontStyle="italic"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        ex
      </text>
    </svg>
  );
}

export function SqlIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#38BDF8" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.5" />
      <path
        d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13"
        stroke="#38BDF8"
        strokeWidth="1.5"
      />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" stroke="#38BDF8" strokeWidth="1.5" />
    </svg>
  );
}

export function MysqlIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#00758F" />
      <ellipse cx="12" cy="7.2" rx="5.8" ry="2.2" fill="#F29111" />
      <path
        d="M6.2 7.2v9.4c0 1.22 2.6 2.2 5.8 2.2s5.8-.98 5.8-2.2V7.2"
        stroke="#FFFFFF"
        strokeWidth="1.4"
      />
      <path d="M6.2 11.9c0 1.22 2.6 2.2 5.8 2.2s5.8-.98 5.8-2.2" stroke="#FFFFFF" strokeWidth="1.4" />
    </svg>
  );
}

export function SqliteIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#0F80CC" />
      <path
        d="M17.8 5.2c-3.8.2-7.6 2.6-8.9 6.2-.9 2.5-.7 4.9-.7 4.9l-1.7 2.5 1 .7 1.4-2.2s2.5.2 4.8-1.2c3.1-1.9 4.5-6.7 4.1-10.9ZM8.3 16.6l7.7-9.2"
        fill="#AEE3FF"
        stroke="#0F80CC"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#F05033" />
      <circle cx="8.2" cy="7.8" r="1.9" fill="#fff" />
      <circle cx="8.2" cy="16.4" r="1.9" fill="#fff" />
      <circle cx="15.8" cy="10.2" r="1.9" fill="#fff" />
      <path d="M8.2 9.7v4.8M8.2 16.4c0-4.6 7.6-2.5 7.6-6.2" stroke="#fff" strokeWidth="1.5" />
    </svg>
  );
}

export function GithubIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function LinkedinIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

const iconMap: Record<SkillIcon, (props: IconProps) => React.ReactElement> = {
  python: PythonIcon,
  javascript: JavaScriptIcon,
  sql: SqlIcon,
  html: HtmlIcon,
  css: CssIcon,
  bootstrap: BootstrapIcon,
  react: ReactIcon,
  node: NodeIcon,
  express: ExpressIcon,
  mysql: MysqlIcon,
  sqlite: SqliteIcon,
  git: GitIcon,
};

export function TechIcon({ name, className }: { name: SkillIcon; className?: string }) {
  const Component = iconMap[name];
  return <Component className={cn("h-6 w-6", className)} aria-hidden="true" />;
}
