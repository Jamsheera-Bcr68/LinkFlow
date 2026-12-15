import api from "../libraries/axios";
import { API_ENDPOINTS } from "./api.endpoints";

export const linkService = {
  async dashboardData() {
    const res = await api.get(API_ENDPOINTS.DASHBOARD);

    return res.data;
  },

  async createNewShortUrl(url: string) {
    const res = await api.post(API_ENDPOINTS.LINKS, { originalUrl: url });

    return res.data;
  },

  async getOriginalUrl(shortCode: string) {
    const res = await api.get(API_ENDPOINTS.LINK_REDIRECT(shortCode));

    return res.data;
  },

  async deleteLink(id: string) {
    console.log("from delete", id);

    const res = await api.delete(API_ENDPOINTS.LINK(id));
    console.log("delete resoponse", res);

    return res.data;
  },

  async getLinks(
    search: string,
    page: number,
    limit: number,
    sortBy: "newest" | "oldest",
  ) {
    console.log(
      "from get links,serch,page,limit,sortBh",
      search,
      page,
      limit,
      sortBy,
    );

    const res = await api.get(API_ENDPOINTS.LINKS, {
      params: {
        search,
        page,
        limit,
        sortBy,
      },
    });
    console.log(" response after getting links", res.data);

    return res.data;
  },
};
