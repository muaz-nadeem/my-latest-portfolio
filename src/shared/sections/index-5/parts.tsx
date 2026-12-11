import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/** Small building blocks shared by the personal portfolio sections. */

export function ArrowUpRight() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
      <path d="M0.75 9.94L9.94 0.75M9.94 0.75H3.19M9.94 0.75V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ArrowTurn() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none" aria-hidden="true">
      <path
        d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Uppercase label above a section heading. */
export function Eyebrow({ children, className = "neutral-900" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`pf-eyebrow ${className}`}>
      {children}
      <ArrowUpRight />
    </span>
  );
}

type CtaProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Extra class for each of the three animated pieces, e.g. a background. */
  pieceClass?: string;
  newTab?: boolean;
};

/** The template's animated pill button, for site pages, in-page anchors, files and external links. */
export function CtaButton({ href, children, className = "", pieceClass = "", newTab = false }: CtaProps) {
  const link = {
    href,
    ...(href.startsWith("#") ? { "data-scroll-to": "" } : {}),
    ...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {}),
  };
  const piece = (pieceName: string, content: ReactNode, hidden = false) => {
    const props = {
      className: `${pieceName} ${pieceClass}`,
      ...(hidden ? { "aria-hidden": true, tabIndex: -1 } : {}),
    };
    // Site pages go through the router; everything else is a plain link.
    return href.startsWith("/") && !newTab ? (
      <Link to={href} {...props}>{content}</Link>
    ) : (
      <a {...link} {...props}>{content}</a>
    );
  };
  return (
    <div className={`at-btn-group ${className}`}>
      {piece("at-btn-circle", <ArrowTurn />, true)}
      {piece("at-btn z-index-1", children)}
      {piece("at-btn-circle", <ArrowTurn />, true)}
    </div>
  );
}
