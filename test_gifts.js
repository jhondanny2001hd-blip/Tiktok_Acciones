const { WebcastPushConnection } = require('tiktok-live-connector');

async function test() {
  let conn = new WebcastPushConnection('test');
  try {
    let gifts = await conn.getAvailableGifts();
    console.log(`Got ${gifts.length} gifts`);
    console.log(gifts[0]);
  } catch (e) {
    console.error(e);
  }
}
test();
