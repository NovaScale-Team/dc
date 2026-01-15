const axios = require('axios');
const config = require('./config.json');

async function listGuilds() {
    console.log('=== Botun Bulunduğu Sunucular ===\n');

    try {
        const response = await axios({
            method: 'GET',
            url: 'https://discord.com/api/v10/users/@me/guilds',
            headers: {
                Authorization: `Bot ${config.token}`
            }
        });

        if (response.data.length === 0) {
            console.log('Bot hiçbir sunucuda bulunmuyor!');
            return;
        }

        response.data.forEach((guild, i) => {
            console.log(`${i + 1}. ${guild.name}`);
            console.log(`   ID: ${guild.id}`);
            console.log('');
        });

        console.log('=================================');
        console.log('Toplam:', response.data.length, 'sunucu');
    } catch (err) {
        console.log('❌ Hata:', err.response ? err.response.data : err.message);
    }
}

listGuilds();
