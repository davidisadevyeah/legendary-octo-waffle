const { SlashCommandBuilder } = require('discord.js');
const { useQueue } = require('discord-player');
const { errorEmbed, createEmbed } = require('../../utils/embedUtils');

module.exports = {
  data: new SlashCommandBuilder().setName('pause').setDescription('Pause or resume music'),
  async execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue?.isPlaying()) return interaction.reply({ embeds: [errorEmbed('Nothing is playing.')], ephemeral: true });
    const paused = queue.node.isPaused();
    paused ? queue.node.resume() : queue.node.pause();
    interaction.reply({ embeds: [createEmbed({ title: paused ? '▶ Resumed' : '⏸ Paused', description: paused ? 'Music resumed.' : 'Music paused.', color: 0x7c3aed })] });
  },
};
