const { WebcastPushConnection } = require('tiktok-live-connector');
const conn = new WebcastPushConnection('usuario', { enableExtendedGiftInfo: true });
conn.getAvailableGifts().then(gifts => {
  console.log(`Got ${gifts.length} gifts`);
  for (let i = 0; i < 10 && i < gifts.length; i++) {
    console.log(gifts[i].diamond_count, gifts[i].name);
  }
}).catch(console.error);
