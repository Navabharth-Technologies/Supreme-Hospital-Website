import { motion } from "framer-motion";
import { srcSetFor, srcFor } from "../lib.jsx";
import images from "../data/images.json";

/** Responsive, lazy image with intrinsic size to avoid layout shift. */
export function Img({ name, alt, sizes = "100vw", eager = false, className = "" }) {
  const m = images[name];
  return (
    <img
      src={srcFor(name)}
      srcSet={srcSetFor(name)}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}

export function Placeholder({ children }) {
  return <span className="ph">[PLACEHOLDER]{children ? `: ${children}` : ""}</span>;
}

/** Subtle one-time reveal. Honoured by MotionConfig reducedMotion="user". */
export function Reveal({ children, className = "", delay = 0, as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </Tag>
  );
}

export function SectionHead({ index, eyebrow, id, children, lead }) {
  return (
    <header className="mb-10 max-w-3xl md:mb-14">
      <p className="eyebrow">
        <span className="tabular-nums">{index}</span>
        <span aria-hidden="true">/</span>
        {eyebrow}
      </p>
      <h2 id={id} className="display mt-4 text-[clamp(2rem,6.2vw,3.5rem)]">{children}</h2>
      {lead && <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">{lead}</p>}
    </header>
  );
}

export function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}
