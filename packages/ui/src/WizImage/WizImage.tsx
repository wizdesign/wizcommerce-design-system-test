import { forwardRef, useState, type HTMLAttributes, type ImgHTMLAttributes } from "react";
import { cx } from "../utils/cx";
import { ImageIcon } from "../icons/ImageIcon";
import s from "./WizImage.module.css";

export type WizImageType = "row" | "thumbnail" | "category-card" | "card" | "wizpilot-card" | "main";

export interface WizImageProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Figma: Type (frame size). Default "thumbnail". */
  type?: WizImageType;
  src?: string;
  /** Required when src is set ("" for decorative). */
  alt?: string;
  /** object-fit. Default "cover". */
  fit?: "cover" | "contain";
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  /** Figma: Border. */
  bordered?: boolean;
  /** Figma: Empty. Forces the empty state (also shown when src is missing or fails). */
  empty?: boolean;
}

const TYPE: Record<WizImageType, string> = {
  row: s.row, thumbnail: s.thumbnail, "category-card": s.categoryCard, card: s.card, "wizpilot-card": s.wizpilotCard, main: s.main,
};

export const WizImage = forwardRef<HTMLSpanElement, WizImageProps>(function WizImage(
  { type = "thumbnail", src, alt = "", fit = "cover", loading, bordered = false, empty = false, className, ...rest },
  ref,
) {
  const [failed, setFailed] = useState(false);
  const showEmpty = empty || !src || failed;
  return (
    <span ref={ref} className={cx(s.root, TYPE[type], bordered && s.bordered, className)} {...rest}>
      {showEmpty ? (
        <span className={s.empty} role={alt ? "img" : undefined} aria-label={alt || undefined}>
          <ImageIcon aria-hidden="true" />
        </span>
      ) : (
        <img className={cx(s.img, fit === "contain" && s.contain)} src={src} alt={alt} loading={loading} onError={() => setFailed(true)} />
      )}
    </span>
  );
});
