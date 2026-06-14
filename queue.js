const { SlashCommandBuilder } = require('discord.js');
const { useQueue } = require('discord-player');
const { errorEmbed, createEmbed } = require('../../utils/embedUtils');

module.exports = {
  data: new SlashCommandBuilder().setName('queue').setDescription('Show the music queue'),
  async execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue?.tracks.size && !queue?.currentTrack) {
      return interaction.reply({ embeds: [errorEmbed('Queue is empty.')], ephemeral: true });
    }
    const tracks = queue.tracks.toArray().slice(0, 10);
    const desc = tracks.length
      ? tracks.map((t, i) => `**${i + 1}.** [${t.title}](${t.url}) — ${t.duration}`).join('\n')
      : 'No upcoming tracks.';
    interaction.reply({
      embeds: [createEmbed({
        title: '🎶 Queue',
        description: `**Now:** ${queue.currentTrack?.title || 'Nothing'}\n\n${desc}`,
        color: 0x7c3aed,
        footer: `${queue.tracks.size} tracks · Vol: ${queue.node.volume}%`,
      })],
    });
  },
};
