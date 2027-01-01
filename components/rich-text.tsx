/** Text from the content file, with **bold** words. */
export function Bold({ children }: { children: string }) {
  return <>{children.split("**").map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}</>;
}

export const telHref = (value: string) => `tel:${value.replace(/[^\d+]/g, "")}`;
