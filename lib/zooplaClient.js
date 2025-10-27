// lib/zooplaClient.js (server side only)
import { ApifyClient } from 'apify-client';

export async function runZooplaViaClient(url) {
  const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
  const run = await client.actor('dhrumil/zoopla-scraper').call({
    listUrls: [{ url }],
    fullPropertyDetails: false,
  });
  const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 1000 });
  return items;
}
