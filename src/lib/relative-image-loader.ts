// Only used by the static preview build: serve images from a relative path.
export default function relativeLoader({ src, width }: { src: string; width: number }) {
  return `.${src}#w${width}`;
}
