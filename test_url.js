const https = require('https');
const url = 'https://api.papermc.io/v2/projects/paper/versions/1.21/builds/130/downloads/paper-1.21-130.jar';
https.get(url, (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', res.headers);
  let size = 0;
  res.on('data', (chunk) => size += chunk.length);
  res.on('end', () => console.log('Total size:', size));
});
