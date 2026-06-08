export function BlocksRenderer({ content }: { content: any[] }) {
  if (!content) return null;

  return content.map((block: any, index: number) => {
    switch (block.type) {
      case "paragraph":
        return (
          <p key={index} className="mb-6 text-lg leading-relaxed text-zinc-700">
            {block.children.map((child: any, i: number) => (
              <span key={i} className={child.bold ? "font-bold text-primary" : ""}>
                {child.text}
              </span>
            ))}
          </p>
        );
      case "heading":
        const headingStyles = "font-bold text-primary mb-4 mt-8";
        switch (block.level) {
          case 1: return <h1 key={index} className={`${headingStyles} text-4xl`}>{block.children[0].text}</h1>;
          case 2: return <h2 key={index} className={`${headingStyles} text-3xl`}>{block.children[0].text}</h2>;
          case 3: return <h3 key={index} className={`${headingStyles} text-2xl`}>{block.children[0].text}</h3>;
          default: return <h4 key={index} className={`${headingStyles} text-xl`}>{block.children[0].text}</h4>;
        }
      case "list":
        const ListTag = block.format === "ordered" ? "ol" : "ul";
        return (
          <ListTag key={index} className="mb-6 ml-6 list-disc text-zinc-700 space-y-2">
            {block.children.map((item: any, i: number) => (
              <li key={i}>{item.children[0].text}</li>
            ))}
          </ListTag>
        );
      case "image":
        return (
          <div key={index} className="my-8 rounded-xl overflow-hidden shadow-md">
            <img
              src={`http://192.168.0.13:1337${block.image.url}`}
              alt={block.image.alternativeText || "Imagem"}
              className="w-full h-auto"
            />
          </div>
        );
      default:
        return null;
    }
  });
}
