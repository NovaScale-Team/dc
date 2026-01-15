const axios = require('axios');
const config = require('./config.json');

// DOĞRU SUNUCU ID'Sİ
const GUILD_ID = '1452386480852046017';
const USER_ID = '1399504058846416927';  // Sizin ID'niz

async function listRoles() {
    console.log('=== Sunucudaki Roller ===\n');

    try {
        const response = await axios({
            method: 'GET',
            url: `https://discord.com/api/v10/guilds/${GUILD_ID}/roles`,
            headers: {
                Authorization: `Bot ${config.token}`
            }
        });

        response.data.sort((a, b) => b.position - a.position).forEach((role, i) => {
            console.log(`${role.position}. ${role.name} - ID: ${role.id}`);
        });
    } catch (err) {
        console.log('❌ Hata:', err.response ? err.response.data : err.message);
    }
}

listRoles();
