const GUILD_ID  = '1466423603611439165';
const BOT_TOKEN = 'MTQ2NjQyMzYwMzYxMTQzOTE2NQ.G3gnjR.8E20ofZjQl1k2gQf3LzAa_jCyibnXWT-HLz1MU';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  try {
    const r = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}?with_counts=true`, {
      headers: {
        'Authorization': `Bot ${BOT_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'DiscordBot (https://catlol.vercel.app, 1.0)'
      }
    });

    if (!r.ok) {
      return res.status(200).json({ totalMembers: '404', onlineMembers: 'OFF', error: `HTTP ${r.status}` });
    }

    const data = await r.json();
    return res.status(200).json({
      totalMembers:  String(data.approximate_member_count  ?? 0),
      onlineMembers: String(data.approximate_presence_count ?? 0)
    });
  } catch (e) {
    return res.status(200).json({ totalMembers: '404', onlineMembers: 'OFF', error: e.message });
  }
}
