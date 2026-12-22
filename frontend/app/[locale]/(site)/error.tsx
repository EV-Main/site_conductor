"use client";

// The same 500 screen as one level up. An error boundary renders inside the
// layout of its own segment, so this one keeps the header and footer. The shell
// stays a Server Component.
export { default } from "../error";
