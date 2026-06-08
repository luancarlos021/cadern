import { fetchAPI } from "@/lib/api";

export async function getMinistries(page: number = 1, pageSize: number = 9) {
  return await fetchAPI({
    path: "/ministries",
    urlParamsObject: {
      "populate": "*",
      "sort": "name:asc",
      "pagination[page]": page,
      "pagination[pageSize]": pageSize
    }
  });
}

export async function getMinistryByDocumentId(documentId: string) {
  const data = await fetchAPI({
    path: `/ministries/${documentId}`,
    urlParamsObject: {
      "populate": "*"
    }
  });
  return data.data;
}
