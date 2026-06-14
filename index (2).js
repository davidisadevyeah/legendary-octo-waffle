require('dotenv').config();

const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const { Player } = require('discord-player');
const mongoose = require('mongoose');

const config = require('./config/config');
const loadCommands = require('./handlers/commandHandler');
const loadEvents = require('./handlers/eventHandler');
const startApi = require('./api/server');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.GuildMessageReactions
    ],
    partials: [
        Partials.Channel,
        Partials.Message,
        Partials.Reaction
    ]
});

client.commands = new Collection();
client.cooldowns = new Collection();

/* ---------------- MUSIC PLAYER ---------------- */

const player = new Player(client);

// IMPORTANT: load extractors (required for search/play)
(async () => {
    try {
        await player.extractors.loadDefault();
        console.log('[Music] Extractors loaded');
    } catch (err) {
        console.error('[Music] Extractor load failed:', err);
    }
})();

client.player = player;

/* ---------------- PLAYER EVENTS ---------------- */

player.events.on('playerStart', (queue, track) => {
    queue.metadata?.channel?.send(
        `🎵 Now Playing: **${track.title}**`
    ).catch(() => {});
});

player.events.on('audioTrackAdd', (queue, track) => {
    queue.metadata?.channel?.send(
        `➕ Added **${track.title}**`
    ).catch(() => {});
});

player.events.on('emptyQueue', (queue) => {
    queue.metadata?.channel?.send('✅ Queue finished.').catch(() => {});
});

player.events.on('error', (queue, error) => {
    console.error('[Player Error]', error);
    queue?.metadata?.channel?.send(`❌ ${error.message}`).catch(() => {});
});

/* ---------------- DATABASE ---------------- */

mongoose.connect(config.mongoUri)
    .then(() => console.log('[DB] MongoDB connected'))
    .catch(err => {
        console.error('[DB] Failed:', err.message);
        process.exit(1);
    });

/* ---------------- HANDLERS ---------------- */

loadCommands(client);
loadEvents(client);

/* ---------------- API ---------------- */

startApi(client);

/* ---------------- LOGIN ---------------- */

client.login(config.token);

module.exports = client;