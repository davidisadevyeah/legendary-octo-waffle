const { SlashCommandBuilder } = require('discord.js');
const { useQueue } = require('discord-player');
const { errorEmbed, createNowPlayingEmbed } = require('../../utils/embedUtils');

module.exports = {
  data: new SlashCommandBuilder().setName('nowplaying').setDescription('Show the current track').addAliases?.(['np']),
  async execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue?.isPlaying()) return interaction.reply({ embeds: [errorEmbed('Nothing is playing.')], ephemeral: true });
    const track = queue.currentTrack;
    const progress = queue.node.createProgressBar();
    const embed = createNowPlayingEmbed(track).addFields({ name: 'Progress', value: progress || '—' });
    interaction.reply({ embeds: [embed] });
  },
};
