const Discord = require("discord.js");
const { EmbedBuilder,MessageEmbed } = require("discord.js")
const fs = require("fs");
const db = require('croxydb')
const config = require("./config.json");
// CloudLinux / Env Support
if(process.env.TOKEN) config.token = process.env.TOKEN;
if(process.env.BOT_ID) config["bot-id"] = process.env.BOT_ID;
if(process.env.OWNER_ID) config.sahip = process.env.OWNER_ID;
if(process.env.PREFIX) config.prefix = process.env.PREFIX;
//

const functions = require('./function/functions');
const Rest = require("@discordjs/rest");
const DiscordApi = require("discord-api-types/v10");

const client = new Discord.Client({
	intents: [
		Discord.GatewayIntentBits.Guilds,
		Discord.GatewayIntentBits.GuildMembers,
		Discord.GatewayIntentBits.GuildModeration,
		Discord.GatewayIntentBits.GuildEmojisAndStickers,
		Discord.GatewayIntentBits.GuildIntegrations,
		Discord.GatewayIntentBits.GuildWebhooks,
		Discord.GatewayIntentBits.GuildInvites,
		Discord.GatewayIntentBits.GuildVoiceStates,
		Discord.GatewayIntentBits.GuildPresences,
		Discord.GatewayIntentBits.GuildMessages,
		Discord.GatewayIntentBits.GuildMessageReactions,
		Discord.GatewayIntentBits.GuildMessageTyping,
		Discord.GatewayIntentBits.DirectMessages,
		Discord.GatewayIntentBits.DirectMessageReactions,
		Discord.GatewayIntentBits.DirectMessageTyping,
		Discord.GatewayIntentBits.MessageContent,
		Discord.GatewayIntentBits.GuildScheduledEvents,
		Discord.GatewayIntentBits.AutoModerationConfiguration,
		Discord.GatewayIntentBits.AutoModerationExecution
	],
	partials: [
		Discord.Partials.Message,
		Discord.Partials.Channel,
		Discord.Partials.GuildMember,
		Discord.Partials.Reaction,
		Discord.Partials.GuildScheduledEvent,
		Discord.Partials.User,
		Discord.Partials.ThreadMember
	],
	allowedMentions: {
		parse: ["users", "roles", "everyone"]
	},
	retryLimit: 5
});

global.client = client;
client.commands = (global.commands = []);

//
console.log(`[-] ${fs.readdirSync("./commands").length} komut algılandı.`)

for(let commandName of fs.readdirSync("./commands")) {
	if(!commandName.endsWith(".js")) return;

	const command = require(`./commands/${commandName}`);	
	client.commands.push({
		name: command.name.toLowerCase(),
		description: command.description.toLowerCase(),
		options: command.options,
		dm_permission: false,
		type: 1
	});

	console.log(`[+] ${commandName} komutu başarıyla yüklendi.`)
}

client.on('messageCreate', msg => { 
	
	if (msg.content === `<@${config["bot-id"]}>`) {
        msg.reply('Birisi Beni Çağırdı Sanırım Komutlarıma `/yardım` ile bakabilirsin  💕');
    }
	
  });
  client.on('messageCreate', msg => {
    const content = msg.content.toLowerCase(); 

    const replies = {
        'sa': 'as cnm la naber 😋',
        'naber': 'iyi senden naber 😃',
        'sea': 'as cnm la naber 😋',
        'selam': 'as cnm la naber 😋',
        'selamun aleyküm': 'as cnm la naber 😋',
        'selamunaleyküm': 'as cnm la naber 😋',
        'selamunaleykum': 'as cnm la naber 😋'
    };
		if (replies[content]) {
			msg.reply(replies[content]);
		}
	});
// 

console.log(`[-] ${fs.readdirSync("./events").length} olay algılandı.`)

for(let eventName of fs.readdirSync("./events")) {
	if(!eventName.endsWith(".js")) return;

	const event = require(`./events/${eventName}`);	
	const evenet_name = eventName.split(".")[0];

	client.on(event.name, (...args) => {
		event.run(client, ...args).catch(err => {
			console.error(`[!] ${eventName} olayında hata:`, err);
		});
	});

	console.log(`[+] ${eventName} olayı başarıyla yüklendi.`)
}



client.once("clientReady", async() => {
	const rest = new Rest.REST({ version: "10" }).setToken(config.token);
  try {
    await rest.put(DiscordApi.Routes.applicationCommands(client.user.id), {
      body: client.commands,  //
    });
	
	console.log(`${client.user.tag} Aktif! 💕`);
	db.set("botAcilis_", Date.now());

  } catch (error) {
    throw error;
  }
});

client.login(config.token).then(() => {
	console.log(`[-] Discord API'ye istek gönderiliyor.`);
}).catch((err) => {
	console.log(`[x] Discord API Hatası: ${err.message}`);
});
