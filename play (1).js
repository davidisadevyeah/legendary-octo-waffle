const { SlashCommandBuilder } = require('discord.js');
const play = require('play-dl');
const {
    joinVoiceChannel,
    createAudioPlayer,
    createAudioResource,
    AudioPlayerStatus,
    NoSubscriberBehavior
} = require('@discordjs/voice');

const queue = new Map(); // guildId -> array

module.exports = {
    data: new SlashCommandBuilder()
        .setName('play')
        .setDescription('Play a song')
        .addStringOption(opt =>
            opt.setName('query')
                .setDescription('Song name or URL')
                .setRequired(true)
        ),

    async execute(interaction) {
        const query = interaction.options.getString('query');
        const vc = interaction.member.voice?.channel;

        if (!vc) {
            return interaction.reply({ content: 'Join a voice channel first.', ephemeral: true });
        }

        await interaction.deferReply();

        try {
            let search = query;

            if (!query.startsWith('http')) {
                const results = await play.search(query, { limit: 1 });
                if (!results.length) {
                    return interaction.editReply('No results found.');
                }
                search = results[0].url;
            }

            const stream = await play.stream(search);
            const resource = createAudioResource(stream.stream, {
                inputType: stream.type
            });

            const player = createAudioPlayer({
                behaviors: {
                    noSubscriber: NoSubscriberBehavior.Play
                }
            });

            const connection = joinVoiceChannel({
                channelId: vc.id,
                guildId: vc.guild.id,
                adapterCreator: vc.guild.voiceAdapterCreator
            });

            player.play(resource);
            connection.subscribe(player);

            player.on(AudioPlayerStatus.Idle, () => {
                connection.destroy();
            });

            await interaction.editReply(`🎵 Now playing: **${search}**`);

        } catch (err) {
            console.error(err);
            await interaction.editReply(`Error: ${err.message}`);
        }
    }
};