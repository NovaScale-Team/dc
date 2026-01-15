const axios = require('axios');
const config = require('./config.json');

async function checkToken() {
    try {
        const response = await axios.get('https://discord.com/api/v10/users/@me', {
            headers: { Authorization: `Bot ${config.token}` }
        });
        console.log('Token geçerli! Bot Adı:', response.data.username);
    } catch (err) {
        if (err.response) {
            console.log('Discord API Hatası (Kod ' + err.response.status + '):', err.response.data.message);
        } else {
            console.log('Bağlantı Hatası:', err.message);
        }
    }
}

checkToken();
