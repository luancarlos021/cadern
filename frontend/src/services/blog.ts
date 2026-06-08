import { fetchAPI } from "@/lib/api";

export async function getLatestPosts(page: number = 1, pageSize: number = 9) {
  return await fetchAPI({
    path: "/posts",
    urlParamsObject: {
      "populate": "*",
      "sort": "publishedAt:desc",
      "pagination[page]": page,
      "pagination[pageSize]": pageSize
    }
  });
}

export async function getPostBySlug(slug: string) {
  const data = await fetchAPI({
    path: "/posts",
    urlParamsObject: {
      "populate": "*",
      "filters[slug][$eq]": slug
    }
  });
  return data.data && data.data.length > 0 ? data.data[0] : null;
}
