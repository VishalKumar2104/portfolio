import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Prefix root-relative asset paths with the configured Next.js basePath. */
export function withBasePath(path: string): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("data:")) {
    return path;
  }

  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(
    /\/+$/,
    ""
  );
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (!basePath || normalizedPath === basePath || normalizedPath.startsWith(`${basePath}/`)) {
    return normalizedPath;
  }

  return `${basePath}${normalizedPath}`;
}

/** Custom Next.js Image loader for static GitHub Pages exports under basePath. */
export default function githubPagesImageLoader({
  src,
}: {
  src: string;
}): string {
  return withBasePath(src);
}
