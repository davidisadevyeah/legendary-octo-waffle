const { SlashCommandBuilder } = require('discord.js');
const { useQueue } = require('discord-player');
const { errorEmbed, createEmbed } = require('../../utils/embedUtils');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('volume')
    .setDescription('Set the volume')
    .addIntegerOption(o => o.setName('level').setDescription('Volume 0-200').setRequired(true).setMinValue(0).setMaxValue(200)),
  async execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue) return interaction.reply({ embeds: [errorEmbed('Nothing is playing.')], ephemeral: true });
    const level = interaction.options.getInteger('level');
    queue.node.setVolume(level);
    interaction.reply({ embeds: [createEmbed({ title: '🔊 Volume', description: `Volume set to **${level}%**`, color: 0x06b6d4 })] });
  },
};
