import { fetchAPI } from "@/lib/api";

export async function getUpcomingEvents(page: number = 1, pageSize: number = 9) {
  return await fetchAPI({
    path: "/events",
    urlParamsObject: {
      "populate": "*",
      "sort": "date:asc",
      "pagination[page]": page,
      "pagination[pageSize]": pageSize
    }
  });
}

export async function getEventByDocumentId(documentId: string) {
  const data = await fetchAPI({
    path: `/events/${documentId}`,
    urlParamsObject: {
      "populate": "*"
    }
  });
  return data.data;
}
