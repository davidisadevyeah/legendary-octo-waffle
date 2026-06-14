const { SlashCommandBuilder } = require('discord.js');
const { useQueue } = require('discord-player');
const { errorEmbed, createEmbed } = require('../../utils/embedUtils');

module.exports = {
  data: new SlashCommandBuilder().setName('stop').setDescription('Stop music and clear the queue'),
  async execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue) return interaction.reply({ embeds: [errorEmbed('Nothing is playing.')], ephemeral: true });
    queue.delete();
    interaction.reply({ embeds: [createEmbed({ title: '⏹ Stopped', description: 'Music stopped and queue cleared.', color: 0xef4444 })] });
  },
};
