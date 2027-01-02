// Story reads for the news page, which is made on each visit. Keeps serving the
// last good copy when the API is down (see blogCache.js). Server only.
import { unstable_cache } from "next/cache";
import * as news from "@/lib/news";

export const getNewsStory = unstable_cache(news.getNewsStory, ["news-story"], { revalidate: 60 });
