import { getPostBySlug } from "@/services/blog";
import { notFound } from "next/navigation";
import { BlocksRenderer } from "@/components/BlocksRenderer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Share2 } from "lucide-react";

export default async function NewsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="min-h-screen pt-24 pb-12 bg-zinc-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Notícias", href: "/noticias" },
          { label: post.title }
        ]} />

        {/* Banner com imagem */}
        <div className="bg-primary rounded-2xl overflow-hidden mb-8 h-80 flex items-center justify-center">
          {post.coverImage?.url ? (
            <img src={`http://192.168.0.13:1337${post.coverImage.url}`} alt={post.title} className="w-full h-full object-cover" />
          ) : (
            <div className="text-white/30 text-lg">Sem imagem</div>
          )}
        </div>

        {/* Conteúdo no Card */}
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-4xl font-bold text-primary leading-tight">{post.title}</h1>
            <button className="flex items-center gap-2 text-primary hover:text-accent transition">
              <Share2 size={20} /> Compartilhar
            </button>
          </div>

          <div className="prose prose-zinc prose-lg max-w-none text-zinc-700">
            <BlocksRenderer content={post.content} />
          </div>
        </div>
      </div>
    </article>
  );
}
