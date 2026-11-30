import { forwardRef, useState, type HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import { UserIcon } from "../icons/UserIcon";
import s from "./WizAvatar.module.css";

export type WizAvatarColor = "green" | "red" | "yellow" | "purple" | "blue";

export interface WizAvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Full name. Drives Figma Type=initials and the accessible name. */
  name?: string;
  /** Figma: Initials. Overrides the initials derived from `name`. */
  initials?: string;
  /** Image URL (Figma Type=image). */
  src?: string;
  /** Alt text for the image. Defaults to `name`. */
  alt?: string;
  /** Figma: Size. Default "md". */
  size?: "xs" | "sm" | "md" | "lg";
  /** Figma: Color (initials only). Default "green". */
  color?: WizAvatarColor;
}

const toInitials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("");

export const WizAvatar = forwardRef<HTMLSpanElement, WizAvatarProps>(function WizAvatar(
  { name, initials, src, alt, size = "md", color = "green", className, ...rest },
  ref,
) {
  const [broken, setBroken] = useState(false);
  const text = initials ?? (name ? toInitials(name) : "");
  const type = src && !broken ? "image" : text ? "initials" : "icon";
  const textClass = size === "lg" ? "wc-text-sm-medium" : size === "md" ? "wc-text-xs-medium" : "wc-text-2xs-medium";
  const label = rest["aria-label"] ?? alt ?? name;
  return (
    <span
      ref={ref}
      role="img"
      aria-label={label}
      className={cx(s.root, s[size], type === "initials" && s[color], type === "icon" && s.icon, type === "image" && s.image, className)}
      {...rest}
    >
      {type === "image" && <img className={s.img} src={src} alt="" onError={() => setBroken(true)} />}
      {type === "initials" && <span className={textClass} aria-hidden="true">{text}</span>}
      {type === "icon" && <UserIcon aria-hidden="true" />}
    </span>
  );
});
