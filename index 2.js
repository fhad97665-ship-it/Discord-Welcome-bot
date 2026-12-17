require("dotenv").config();
const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  AttachmentBuilder,
} = require("discord.js");
const path = require("path");

const token = process.env.DISCORD_TOKEN;
const welcomeChannelId = process.env.WELCOME_CHANNEL_ID;

if (!token || !welcomeChannelId) {
  console.error("يرجى ضبط DISCORD_TOKEN و WELCOME_CHANNEL_ID في ملف .env");
  process.exit(1);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

client.once("ready", () => {
  console.log(`تم تشغيل بوت Legendary: ${client.user.tag}`);
});

client.on("guildMemberAdd", async (member) => {
  try {
    const channel = await member.guild.channels.fetch(welcomeChannelId);
    if (!channel || !channel.isTextBased()) {
      console.error("روم الترحيب غير موجود أو ليس رومًا نصيًا.");
      return;
    }

    const logo = new AttachmentBuilder(
      path.join(__dirname, "legendary.webp"),
      { name: "legendary.webp" }
    );

    const embed = new EmbedBuilder()
      .setColor(0xC0C0C0)
      .setTitle("WELCOME TO LEGENDARY")
      .setDescription(
        `ياهلا فيك ${member} في **LEGENDARY** 🖤\n` +
        "نورت السيرفر، نتمنى لك وقتًا ممتعًا بيننا.\n\n" +
        `أنت العضو رقم **${member.guild.memberCount}**`
      )
      .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
      .setImage("attachment://legendary.webp")
      .setFooter({ text: "LEGENDARY • APPLICATIONS" })
      .setTimestamp();

    await channel.send({
      content: `مرحبًا ${member} 👑`,
      embeds: [embed],
      files: [logo],
      allowedMentions: { users: [member.id] },
    });
  } catch (error) {
    console.error("تعذر إرسال رسالة الترحيب:", error);
  }
});

client.login(token);
