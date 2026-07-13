import { XMLParser } from "fast-xml-parser";
import { getNextFeedToFetch, markFeedFetched } from "../db/queries/feeds";
import { createPost } from "../db/queries/posts";

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL: string) {
  const feed = await fetch(feedURL, {
    headers: { "User-Agent": "gator" },
  });
  if (!feed.ok)
    throw new Error(
      `failed to fetch ${feedURL}: ${feed.status} ${feed.statusText}`,
    );
  const text = await feed.text();

  const parser = new XMLParser({
    processEntities: false,
    maxNestedTags: 10000,
  });
  const maybeFeed = parser.parse(text);
  const actualFeed = verifyFeed(maybeFeed);
  return actualFeed;
}

const verifyFeed = (feed: any): RSSFeed => {
  if (!feed.rss?.channel) throw new Error("missing channel");

  const channel = feed.rss.channel;

  if (!channel.title) throw new Error("missing title");
  if (!channel.link) throw new Error("missing link");
  if (!channel.description) throw new Error("missing description");

  const items: any[] = channel.item
    ? Array.isArray(channel.item)
      ? channel.item
      : [channel.item]
    : [];

  const parsed = items.map((item) => {
    if (!item.title || !item.link || !item.description || !item.pubDate) {
      return null;
    }
    return {
      title: item.title,
      link: item.link,
      description: item.description,
      pubDate: item.pubDate,
    } as RSSItem;
  });

  const filtered = parsed.filter(Boolean);

  return {
    channel: {
      title: channel.title,
      link: channel.link,
      description: channel.description,
      item: filtered,
    },
  } as RSSFeed;
};

export async function scrapeFeeds() {
  const nextFeed = await getNextFeedToFetch();
  if (!nextFeed) return;
  const actualFeed = await fetchFeed(nextFeed.url);
  await markFeedFetched(nextFeed.id);

  console.log(
    `scraped ${actualFeed.channel.title} (${actualFeed.channel.link})`,
  );
  actualFeed.channel.item.forEach((item) => {
    createPost(item, nextFeed).then((post) => {
      console.log(`\t*${post.title}`);
    });
  });
}
