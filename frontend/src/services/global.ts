import { fetchAPI } from "@/lib/api";

export async function getGlobalSettings() {
  // O populate=* é importante para trazer as imagens (media) junto
  const data = await fetchAPI({ path: "/globals", urlParamsObject: { populate: "*" } });
  return data.data;
}
