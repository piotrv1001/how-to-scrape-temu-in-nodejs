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
        "https://www.temu.com/search_result.html?search_key=men%20suits&search_method=user&refer_page_el_sn=200010&srch_enter_source=top_search_entrance_10005&_x_vst_scene=adg&_x_ns_irclickid=UP1y4-XAxxyKTPnQCnwESXeyUkswOK35kz3v180&_x_ads_account=18350&_x_ads_id=1583288&_x_ns_iradname=Temu%20Product%20Ad&_x_ns_iradsize=&_x_ns_prodsku=&_x_ns_irmptype=mediapartner&_x_ns_sharedid=252467&_x_ns_ts=1740939886861&_x_ns_randint=7425832&_x_ns_adtype=PRODUCT_CATALOG&_x_ns_irmpgroupname=%22kz%22&_x_ads_channel=impact&_x_ns_mp_value2=&_x_ns_mp_value3=&_x_ns_irmpname=DMS%20CD%20(Netherlands)%20B.V.&_x_ns_irpid=1934383&_x_sessn_id=ud8cc78a0e&refer_page_name=home&refer_page_id=10005_1740943727711_lkx6avedi6&refer_page_sn=10005"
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
