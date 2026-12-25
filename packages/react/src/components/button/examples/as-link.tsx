import { buttonVariants } from "@throwbackui/react/button";

export default function ButtonAsLink() {
  return (
    <a href="/docs" className={buttonVariants({ variant: "secondary" })}>
      Read the docs
    </a>
  );
}
