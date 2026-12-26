import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

const layoutStyles = stylex.create({
  contacts: { marginTop: "var(--line)" },
});

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <main>{children}</main>
      <footer>
        <nav aria-label="Contact links" {...stylex.props(layoutStyles.contacts)}>
          <a href="mailto:h3yniko@gmail.com">Email</a>
          {", "}
          <a href="https://x.com/h3yniko" target="_blank" rel="noopener noreferrer">
            X/Twitter
          </a>
          {", "}
          <a href="https://www.linkedin.com/in/heyniko" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </nav>
      </footer>
    </>
  );
}
