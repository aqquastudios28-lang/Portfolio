/* Icons from the owner's icon pack (rounded, linear), recoloured to follow
   the text colour. Only the ones the site uses are copied in. */
import { cn } from "@/lib/utils";

const PATHS = {
  "arrow-right": (
    <>
      <path d="M14.4302 5.92969L20.5002 11.9997L14.4302 18.0697" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3.5 12H20.33" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M2.43 21.5697L21.57 2.42969" stroke="currentColor" strokeWidth="1.71" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14.21 2.42969H21.57V9.78969" stroke="currentColor" strokeWidth="1.71" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  "copy": (
    <>
      <path d="M16 12.9V17.1C16 20.6 14.6 22 11.1 22H6.9C3.4 22 2 20.6 2 17.1V12.9C2 9.4 3.4 8 6.9 8H11.1C14.6 8 16 9.4 16 12.9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22 6.9V11.1C22 14.6 20.6 16 17.1 16H16V12.9C16 9.4 14.6 8 11.1 8H8V6.9C8 3.4 9.4 2 12.9 2H17.1C20.6 2 22 3.4 22 6.9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  "close": (
    <>
      <path d="M22 2L2 22" stroke="currentColor" strokeWidth="1.71" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2 2L22 22" stroke="currentColor" strokeWidth="1.71" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  "menu": (
    <>
      <path d="M3 7H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M3 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M3 17H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </>
  ),
  "check": (
    <>
      <path d="M20.46 6.17969L8.82003 17.8197L3.53003 12.5297" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  "mail": (
    <>
      <path d="M17 20.5H7C4 20.5 2 19 2 15.5V8.5C2 5 4 3.5 7 3.5H17C20 3.5 22 5 22 8.5V15.5C22 19 20 20.5 17 20.5Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 9L13.87 11.5C12.84 12.32 11.15 12.32 10.12 11.5L7 9" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  "github": (
    <>
      <path d="M4.65977 5.42021C3.10977 7.08021 2.00977 9.40021 2.00977 12.3802C2.00977 14.5902 2.77977 16.6902 3.99977 18.3502C5.43977 20.2302 7.53977 21.3302 8.63977 21.7802V21.0102C8.63977 21.0102 8.63977 19.2402 9.62977 17.7002C7.41977 17.5902 5.64977 15.4902 5.64977 13.0602C5.64977 12.1802 5.97977 11.4002 6.52977 10.7402L6.63977 8.64021C6.63977 8.09021 7.18977 7.76021 7.73977 7.87021L10.0598 8.75021C10.7198 8.64021 11.3898 8.53021 12.1598 8.53021C12.9298 8.53021 13.5998 8.64021 14.2598 8.75021L16.2498 7.76021C16.7998 7.54021 17.3498 7.98021 17.3498 8.53021L17.4598 10.6302C18.0098 11.2902 18.3398 12.1802 18.3398 12.9502C18.3398 15.3802 16.5698 17.3702 14.3598 17.5902C15.3498 19.1402 15.3498 20.9002 15.3498 20.9002V21.6702C16.4498 21.2302 18.5498 20.1202 19.9898 18.2402C21.2098 16.6902 21.9798 14.4802 21.9798 12.2702C21.9798 9.29022 20.8798 6.97021 19.3298 5.31021C17.2298 3.21021 14.3598 2.22021 11.9298 2.22021C9.49977 2.22021 6.62977 3.21021 4.63977 5.42021H4.65977Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  "discord": (
    <>
      <path d="M17.0098 16.25C15.4198 16.9 13.7298 17.24 12.0098 17.25C10.2898 17.24 8.59977 16.9 7.00977 16.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.3398 13.1699C16.1698 13.1699 16.8398 12.3899 16.8398 11.4199C16.8398 10.4499 16.1698 9.66992 15.3398 9.66992C14.5098 9.66992 13.8398 10.4499 13.8398 11.4199C13.8398 12.3899 14.5098 13.1699 15.3398 13.1699Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8.67969 13.1699C9.50969 13.1699 10.1797 12.3899 10.1797 11.4199C10.1797 10.4499 9.50969 9.66992 8.67969 9.66992C7.84969 9.66992 7.17969 10.4499 7.17969 11.4199C7.17969 12.3899 7.84969 13.1699 8.67969 13.1699Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8.30995 16.7C7.84995 17.77 7.27994 18.79 6.62994 19.75C5.05994 19.25 3.56994 18.54 2.19994 17.63C1.55994 13.4 2.49994 9.08 4.82994 5.5C6.15994 4.91 7.56994 4.49 8.99994 4.25C9.10994 4.6 9.18995 4.96 9.26995 5.32C10.1699 5.17 11.0799 5.1 11.9999 5.09C12.9099 5.09 13.8299 5.17 14.7299 5.32C14.8099 4.96 14.8999 4.6 14.9999 4.25C16.4399 4.49 17.8399 4.91 19.1699 5.5C21.4999 9.09 22.4399 13.4 21.7999 17.63C20.4299 18.54 18.9299 19.25 17.3699 19.75C16.7199 18.79 16.1599 17.77 15.6899 16.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  "globe": (
    <>
      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.99998 3H8.99998C7.04998 8.84 7.04998 15.16 8.99998 21H7.99998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15 3C16.95 8.84 16.95 15.16 15 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 16V15C8.84 16.95 15.16 16.95 21 15V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 8.99961C8.84 7.04961 15.16 7.04961 21 8.99961" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  "arrow-left": null,
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const flip = name === "arrow-left";
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      className={cn(
        "inline-block h-[1.2em] w-[1.2em] shrink-0 align-[-0.25em]",
        flip && "-scale-x-100",
        className,
      )}
    >
      {PATHS[flip ? "arrow-right" : name]}
    </svg>
  );
}

/** Picks a mark for an outbound link by its label. */
export function linkIcon(label: string): IconName {
  if (label === "GitHub") return "github";
  if (label === "Discord") return "discord";
  return "globe";
}
