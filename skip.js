const { SlashCommandBuilder } = require('discord.js');
const { useQueue } = require('discord-player');
const { errorEmbed, createEmbed } = require('../../utils/embedUtils');

module.exports = {
  data: new SlashCommandBuilder().setName('skip').setDescription('Skip the current track'),
  async execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue?.isPlaying()) return interaction.reply({ embeds: [errorEmbed('Nothing is playing.')], ephemeral: true });
    const current = queue.currentTrack;
    queue.node.skip();
    interaction.reply({ embeds: [createEmbed({ title: '⏭ Skipped', description: `Skipped **${current?.title}**`, color: 0x06b6d4 })] });
  },
};
