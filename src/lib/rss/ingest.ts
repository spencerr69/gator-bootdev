import { XMLParser } from "fast-xml-parser";

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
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

  const parser = new XMLParser({ processEntities: false });
  const maybeFeed = parser.parse(text);
  const actualFeed = verifyFeed(maybeFeed);
  return actualFeed;
}

const verifyFeed = (feed: any): RSSFeed => {
  if (!feed.rss.channel) throw new Error("missing channel");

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
