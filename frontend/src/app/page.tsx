import { HeroCarousel } from "@/components/HeroCarousel";
import { EventSection } from "@/components/EventSection";
import { NewsSection } from "@/components/NewsSection";
import { AboutSection } from "@/components/AboutSection";
import { DonateCall } from "@/components/DonateCall";
import { getGlobalSettings } from "@/services/global";
import { getLatestPosts } from "@/services/blog";
import { getUpcomingEvents } from "@/services/events";
import { getBanners } from "@/services/banner";

export default async function Home() {
  const [globalData, postsData, eventsData, bannersData] = await Promise.all([
    getGlobalSettings(),
    getLatestPosts(1, 3), // Correção: página 1, 3 posts
    getUpcomingEvents(1, 3), // Padrão: página 1, 3 eventos
    getBanners()
  ]);

  const global = globalData?.[0];

  // getLatestPosts agora retorna o objeto com { data, meta }
  const posts = postsData?.data || [];

  // getUpcomingEvents retorna o objeto com { data, meta }
  const events = eventsData?.data || [];

  const banners = bannersData || [];

  return (
    <main className="flex flex-col pt-20">
      <HeroCarousel banners={banners} />

      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold mb-4 text-primary">{global?.heroTitle || "Bem-vindo"}</h1>
        <p className="text-xl text-primary/80">{global?.heroSubtitle || "Uma comunidade de fé e amor."}</p>
      </section>

      <AboutSection description={global?.serviceSchedule || ""} image={global?.heroImage} />
      <EventSection events={events} />
      <DonateCall />
      <NewsSection news={posts} />
    </main>
  );
}
