import type { ComponentPropsWithoutRef } from "react";
import { slugifyHeading } from "@/lib/slugify";

type HeadingProps = ComponentPropsWithoutRef<"h2">;

function headingText(children: React.ReactNode) {
  return Array.isArray(children) ? children.join("") : String(children);
}

export const mdxComponents = {
  h2: ({ children, ...props }: HeadingProps) => {
    const text = headingText(children);
    return (
      <h2 id={slugifyHeading(text)} {...props}>
        {children}
      </h2>
    );
  },
  h3: ({ children, ...props }: ComponentPropsWithoutRef<"h3">) => {
    const text = headingText(children);
    return (
      <h3 id={slugifyHeading(text)} {...props}>
        {children}
      </h3>
    );
  },
};
