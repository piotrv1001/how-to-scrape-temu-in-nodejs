# How to Scrape Temu Product Listings in Node.js

A minimal Node.js example showing how to scrape Temu product listings using the [Temu Listings Scraper](https://apify.com/piotrv1001/temu-listings-scraper) Apify actor. This repo doesn't implement a scraper from scratch — it shows how to call the existing Apify actor from your own Node.js code.

![Temu scraper sample results](./temu_results.png)

## What this example does

- Calls the `piotrv1001/temu-listings-scraper` Apify actor from Node.js
- Passes a Temu search URL as input
- Waits for the actor run to finish
- Fetches the resulting dataset from Apify
- Prints each product item to the console

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- An [Apify account](https://console.apify.com/sign-up) (free tier works)
- Your [Apify API token](https://console.apify.com/account/integrations)

## Installation

```bash
npm install
```

## Environment setup

Copy the example env file and add your token:

```bash
cp .env.example .env
```

Then open `.env` and set:

```env
APIFY_TOKEN=your_apify_token_here
```

## Usage

```bash
npm start
```

The script runs the actor, prints a link to your dataset in the Apify console, and logs each scraped product.

## Code example

```js
import { ApifyClient } from 'apify-client';
import 'dotenv/config';

// Initialize the ApifyClient with your Apify API token
// Set APIFY_TOKEN in your .env file (copy .env.example to get started)
const client = new ApifyClient({
    token: process.env.APIFY_TOKEN,
});

// Prepare Actor input
const input = {
    "searchUrls": [
        "https://www.temu.com/search_result.html?search_key=men%20suits"
    ]
};

// Run the Actor and wait for it to finish
const run = await client.actor("piotrv1001/temu-listings-scraper").call(input);

// Fetch and print Actor results from the run's dataset (if any)
console.log('Results from dataset');
console.log(`💾 Check your data here: https://console.apify.com/storage/datasets/${run.defaultDatasetId}`);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
items.forEach((item) => {
    console.dir(item);
});

// 📚 Want to learn more 📖? Go to → https://docs.apify.com/api/client/js/docs
```

## Example output

See [`sample-output.json`](./sample-output.json) for a full example. Each product in the dataset includes:

- `id` — Temu product ID
- `title` and `description`
- `price`, `originalPrice`, `discountPercentage`, `currency`
- `salesCount`, `rating`, `totalReviews`
- `imageUrl`, `additionalImages`, `videoUrl`
- `storeId`
- `productUrl`

## Use cases

- **Price monitoring** — track prices and discounts on Temu products over time
- **Competitive research** — analyze listings, ratings, and sales counts in a niche
- **Dropshipping & product discovery** — find trending products with high sales volume
- **Market analysis** — study how Temu prices items across categories and regions
- **Building product catalogs** — pull structured listing data into your own apps or dashboards

## Try the actor on Apify

**[Open the Temu Listings Scraper on Apify](https://apify.com/piotrv1001/temu-listings-scraper)**

## Related resources

- Full guide: [How to scrape Temu product listings](https://www.falconscrape.com/blog/how-to-scrape-temu-product-listings)

## License

MIT
