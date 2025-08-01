```js
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('✅ Bot aktif!'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Keep alive sou port ${PORT}`));const { Client, logger } = require('./lib/client')
const { DATABASE, VERSION } = require('./config')
const { stopInstance } = require('./lib/pm2')

const start = async () => {
  logger.info(`levanter ${VERSION}`)
  try {
    await DATABASE.authenticate({ retry: { max: 3 } })
  } catch (error) {
    const databaseUrl = process.env.DATABASE_URL
    logger.error({ msg: 'Unable to connect to the database', error: error.message, databaseUrl })
    return stopInstance()
  }
  try {
    const bot = new Client()
    await bot.connect()
  } catch (error) {
    logger.error(error)
  }
}
let bannedNumbers = [];

if (text.startsWith('.ban ')) {
  const number = text.split(' ')[1];
  if (!bannedNumbers.includes(number)) {
    bannedNumbers.push(number);
    await sock.sendMessage(from, { text: `✅ number jwenn ban.` );
   else 
    await sock.sendMessage(from,  text: `⚠️{number} te deja ban.` });
  }
  return;
}

if (bannedNumbers.includes(sender)) {
  console.log(`⛔ Moun sa a (${sender}) jwenn ban. Pa reponn.`);
  return;
}
start()
