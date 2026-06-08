import { fetchAPI } from "@/lib/api";

export async function getBanners(limit: number = 4) {
  const data = await fetchAPI({
    path: "/banners",
    urlParamsObject: {
      "populate": "*",
      "pagination[limit]": limit
    }
  });
  return data.data;
}
