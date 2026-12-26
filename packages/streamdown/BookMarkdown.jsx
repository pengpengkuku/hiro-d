import React, { memo, useLayoutEffect, useRef } from "react";
import { Streamdown } from "streamdown";

export function slug(title) {
  return (
    title
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N} _-]/gu, "")
      .trim()
      .replace(/\s+/g, "-") || "section"
  );
}
// The offline reader lives under gallery/, even when opened from a local file.
function bookUrl(url) {
  return /^\/(?!\/)/.test(url) ? ".." + url : url;
}
function Anchor({ href, children }) {
  if (!href) return <span>{children}</span>;
  return (
    <a href={bookUrl(href)} rel="noopener noreferrer">
      {children}
    </a>
  );
}
function headingElement(Tag) {
  return function Heading({ children }) {
    return (
      <Tag>
        <a className="anchor">{children}</a>
      </Tag>
    );
  };
}
const components = {
  strong: "strong",
  h1: headingElement("h1"),
  h2: headingElement("h2"),
  h3: headingElement("h3"),
  h4: headingElement("h4"),
  h5: headingElement("h5"),
  h6: headingElement("h6"),
  a: Anchor,
  table: ({ children }) => (
    <div className="table-wrap">
      <table>{children}</table>
    </div>
  ),
  pre: "pre",
  code: "code",
  inlineCode: "code",
  img: ({ src, alt }) => (src ? <img src={bookUrl(src)} alt={alt || ""} /> : <span>{alt}</span>),
};
export const BookMarkdown = memo(function BookMarkdown({
  text,
  pageId,
  streaming = false,
  print = false,
}) {
  const box = useRef();
  useLayoutEffect(() => {
    const used = new Set();
    for (const heading of box.current.querySelectorAll("h1,h2,h3,h4,h5,h6")) {
      const base = slug(heading.textContent);
      let id = base;
      for (let count = 1; used.has(id); count++) id = base + "-" + count;
      used.add(id);
      heading.id = print ? pageId + "-" + id : id;
      heading.querySelector(".anchor").href = "#" + pageId + "/" + id;
    }
  }, [text, streaming, pageId, print]);
  return (
    <div className="chapter hd-markdown" ref={box}>
      <Streamdown
        components={components}
        mode={streaming ? "streaming" : "static"}
        isAnimating={streaming}
        parseIncompleteMarkdown={streaming}
        controls={false}
      >
        {text}
      </Streamdown>
    </div>
  );
});
