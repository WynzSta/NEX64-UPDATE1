// Rename sesuai kebutuhan luu aja
        require('./Settings/config')
const { 
  default: 
baileys, 
proto, 
jidNormalizedUser, 
generateWAMessage, 
generateWAMessageFromContent, 
getContentType, 
prepareWAMessageMedia 
} = require("@whiskeysockets/baileys");

const {
  downloadContentFromMessage, 
  emitGroupParticipantsUpdate, 
  emitGroupUpdate, 
  generateWAMessageContent, 
  makeInMemoryStore, 
  MediaType, 
  areJidsSameUser, 
  WAMessageStatus, 
  downloadAndSaveMediaMessage, 
  AuthenticationState, 
  GroupMetadata, 
  initInMemoryKeyStore, 
  MiscMessageGenerationOptions, 
  useSingleFileAuthState, 
  BufferJSON, 
  WAMessageProto, 
  MessageOptions, 
  WAFlag, 
  WANode, 
  WAMetric, 
  ChatModification, 
  MessageTypeProto, 
  WALocationMessage, 
  WAContextInfo, 
  WAGroupMetadata, 
  ProxyAgent, 
  waChatKey, 
  MimetypeMap, 
  MediaPathMap,
  WAContactMessage, 
  WAContactsArrayMessage, 
  WAGroupInviteMessage, 
  WATextMessage, 
  WAMessageContent,
  WAMessage, BaileysError, 
  WA_MESSAGE_STATUS_TYPE, 
  MediariyuInfo, 
  URL_REGEX, WAUrlInfo, 
  WA_DEFAULT_EPHEMERAL, 
  WAMediaUpload, 
  mentionedJid, processTime, 
  Browser,
  MessageType, 
  Presence, 
  WA_MESSAGE_STUB_TYPES, 
  Mimetype, 
  relayWAMessage, 
  Browsers, 
  GroupSettingChange, 
  DisriyuectReason, 
  WASocket, 
  getStream, 
  WAProto, 
  isBaileys, 
  AnyMessageContent, 
  fetchLatestBaileysVersion, 
  templateMessage, 
  InteractiveMessage, 
  Header 
} = require("@whiskeysockets/baileys");

const fs = require('fs')
const util = require('util')
const chalk = require('chalk')
const os = require('os')
const axios = require('axios')
const fsx = require('fs-extra')
const crypto = require('crypto')
const cheerio = require('cheerio')
const path = require('path')
const ffmpeg = require('fluent-ffmpeg')
const speed = require('performance-now')
const timestampp = speed();
const BodyForm = require("form-data");
const jimp = require("jimp")
const latensi = speed() - timestampp
const moment = require('moment-timezone')
const {
smsg, 
 tanggal, 
   getTime,
    isUrl, sleep,
     clockString,
      runtime,
       fetchJson,
       getBuffer,
       jsonformat,
      format,
     parseMention,
    getRandom, 
  getGroupAdmins, 
generateProfilePicture
 } = require('./All/Backup/storage')
const { 
imageToWebp, 
videoToWebp, 
writeExifImg, 
writeExifVid, 
addExif 
} = require('./All/Backup/exif.js')

module.exports = clouds = async (clouds, m, chatUpdate, store) => {
const { from } = m
try {
const JsConfuser = require('js-confuser');  
const body = (
    m.mtype === "conversation" ? m.message.conversation :
    m.mtype === "extendedTextMessage" ? m.message.extendedTextMessage.text :
    m.mtype === "imageMessage" ? m.message.imageMessage.caption :
    m.mtype === "videoMessage" ? m.message.videoMessage.caption :
    m.mtype === "documentMessage" ? m.message.documentMessage.caption || "" :
    m.mtype === "audioMessage" ? m.message.audioMessage.caption || "" :
    m.mtype === "stickerMessage" ? m.message.stickerMessage.caption || "" :
    m.mtype === "buttonsResponseMessage" ? m.message.buttonsResponseMessage.selectedButtonId :
    m.mtype === "listResponseMessage" ? m.message.listResponseMessage.singleSelectReply.selectedRowId :
    m.mtype === "templateButtonReplyMessage" ? m.message.templateButtonReplyMessage.selectedId :
    m.mtype === "interactiveResponseMessage" ? JSON.parse(m.msg.nativeFlowResponseMessage.paramsJson).id :
    m.mtype === "messageContextInfo" ? m.message.buttonsResponseMessage?.selectedButtonId || 
    m.message.listResponseMessage?.singleSelectReply.selectedRowId || m.text :
    m.mtype === "reactionMessage" ? m.message.reactionMessage.text :
    m.mtype === "contactMessage" ? m.message.contactMessage.displayName :
    m.mtype === "contactsArrayMessage" ? m.message.contactsArrayMessage.contacts.map(c => c.displayName).join(", ") :
    m.mtype === "locationMessage" ? `${m.message.locationMessage.degreesLatitude}, ${m.message.locationMessage.degreesLongitude}` :
    m.mtype === "liveLocationMessage" ? `${m.message.liveLocationMessage.degreesLatitude}, ${m.message.liveLocationMessage.degreesLongitude}` :
    m.mtype === "pollCreationMessage" ? m.message.pollCreationMessage.name :
    m.mtype === "pollUpdateMessage" ? m.message.pollUpdateMessage.name :
    m.mtype === "groupInviteMessage" ? m.message.groupInviteMessage.groupJid :   
    m.mtype === "viewOnceMessage" ? (m.message.viewOnceMessage.message.imageMessage?.caption || 
                                     m.message.viewOnceMessage.message.videoMessage?.caption || 
                                     "[Pesan sekali lihat]") :
    m.mtype === "viewOnceMessageV2" ? (m.message.viewOnceMessageV2.message.imageMessage?.caption || 
                                       m.message.viewOnceMessageV2.message.videoMessage?.caption || 
                                       "[Pesan sekali lihat]") :
    m.mtype === "viewOnceMessageV2Extension" ? (m.message.viewOnceMessageV2Extension.message.imageMessage?.caption || 
                                                m.message.viewOnceMessageV2Extension.message.videoMessage?.caption || 
                                                "[Pesan sekali lihat]") :
    m.mtype === "ephemeralMessage" ? (m.message.ephemeralMessage.message.conversation ||
                                      m.message.ephemeralMessage.message.extendedTextMessage?.text || 
                                      "[Pesan sementara]") :
    m.mtype === "interactiveMessage" ? "[Pesan interaktif]" :
    m.mtype === "protocolMessage" ? "[Pesan telah dihapus]" :

    ""
);
const budy = (typeof m.text == 'string' ? m.text: '')
const prefix = global.prefa ? /^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi. test(body) ? body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi)[0] : "" : global.prefa ?? global.prefix
const owner = JSON.parse(fs.readFileSync('./All/database/owner.json'))
const Premium = JSON.parse(fs.readFileSync('./All/database/premium.json'))
const isCmd = body.startsWith(prefix)
const command = body.startsWith(prefix) ? body.slice(prefix.length).trim().split(' ').shift().toLowerCase(): ''
const args = body.trim().split(/ +/).slice(1)
const botNumber = await clouds.decodeJid(clouds.user.id)
const isCreator = [botNumber, ...owner].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
const isDev = owner
  .map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net')
  .includes(m.sender)
const isPremium = [botNumber, ...Premium].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
const text = q = args.join(" ")
const quoted = m.quoted ? m.quoted : m
const from = mek.key.remoteJid
const { spawn: spawn, exec } = require('child_process')
const sender = m.isGroup ? (m.key.participant ? m.key.participant : m.participant) : m.key.remoteJid
const groupMetadata = m.isGroup ? await clouds.groupMetadata(from).catch(e => {}) : ''
const participants = m.isGroup ? await groupMetadata.participants : ''
const groupAdmins = m.isGroup ? await getGroupAdmins(participants) : ''
const isBotAdmins = m.isGroup ? groupAdmins.includes(botNumber) : false
const isAdmins = m.isGroup ? groupAdmins.includes(m.sender) : false
const { CatBox, UploadFileUgu, fileIO, pomfCDN, webp2mp4File, webp2mp4} = require('./All/uploader')
const groupName = m.isGroup ? groupMetadata.subject : "";
const beban = m.pushName || "No Name"
const senderNumber = sender.split('@')[0];
const time = moment(Date.now()).tz('Asia/Jakarta').locale('id').format('HH:mm:ss z')
const mime = (quoted.msg || quoted).mimetype || ''
const todayDateWIB = new Date().toLocaleDateString('id-ID', {
  timeZone: 'Asia/Jakarta',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

if (m.message) {
    console.log(chalk.blue(`Pesan : `) + chalk.white(m.body || m.mtype));
    console.log(chalk.red(`Sender : `) + chalk.magenta(beban));
    if (m.isGroup) {
        console.log(chalk.blue(` Group : `) + chalk.green(groupName));
    }
}
const cloudsBotz = [botNumber, ...owner, ...global.owner].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
// QUOTED REPLY TEXT
const Reply = (teks) => {
    clouds.sendMessage(from, {
        text: teks,
        contextInfo: {
        externalAdReply: {
        title: `──Simple V1`, 
        thumbnailUrl: "-", 
        renderLargerThumbnail: true, 
        mediaType: 1, 
        previewType: 1, 
        sourceUrl: "", 
         }
        }
    }, { quoted: m })
}
switch (command) {

break;
default:
if (budy.startsWith('<')) {
if (!isCreator)
function Return(sul) {
sat = JSON.stringify(sul, null, 2)
bang = util.format(sat)
if (sat == undefined) {
bang = util.format(sul)}
return m.reply(bang)}
try {
m.reply(util.format(eval(`(async () => { return ${budy.slice(3)} })()`)))
} catch (e) {
m.reply(String(e))}}
if (budy.startsWith('>')) {
if (!isCreator)
try {
let evaled = await eval(budy.slice(2))
if (typeof evaled !== 'string') evaled = await require('util').inspect(evaled)
await m.reply(evaled) 
} catch (err) {
await m.reply(String(err))
}
}
if (budy.startsWith('$')) {
if (!isCreator)
require("child_process").exec(budy.slice(2), (err, stdout) => {
if (err) return m.reply(`${err}`)
if (stdout) return m.reply(stdout)
})
}
}
} catch (err) {
console.log(require("util").format(err));
}
}
let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
require('fs').unwatchFile(file)
console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
delete require.cache[file]
require(file)
})
