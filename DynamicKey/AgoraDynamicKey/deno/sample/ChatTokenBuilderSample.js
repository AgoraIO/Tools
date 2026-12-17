import { ChatTokenBuilder } from '../src/ChatTokenBuilder.js'
import { Role } from '../src/RtcTokenBuilder2.js'

const appId = Deno.env.get('AGORA_APP_ID')
const appCertificate = Deno.env.get('AGORA_APP_CERTIFICATE')
const userUuid = '2882341273'
const channelName = '7d72365eb983485397e3e3f9d460bdda'
const rtcAccount = '2882341273'
const rtmAccount = '2882341273'
const rtcRole = Role.PUBLISHER
const tokenExpirationInSeconds = 3600
const privilegeExpirationInSeconds = 3600

if (!appId || !appCertificate) {
    console.log('Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE')
    Deno.exit(1)
}

console.log('Chat User Token:', ChatTokenBuilder.buildUserToken(appId, appCertificate, userUuid, tokenExpirationInSeconds))
console.log('Chat App Token:', ChatTokenBuilder.buildAppToken(appId, appCertificate, tokenExpirationInSeconds))

const userTokenWithPrivilege = ChatTokenBuilder.buildUserTokenWithPrivilege(
    appId, appCertificate, userUuid, channelName, rtcAccount, rtmAccount,
    rtcRole, tokenExpirationInSeconds, privilegeExpirationInSeconds
)
console.log('Chat user with RTC and RTM:', userTokenWithPrivilege)

const appTokenWithPrivilege = ChatTokenBuilder.buildAppTokenWithPrivilege(
    appId, appCertificate, channelName, rtcAccount, rtmAccount,
    rtcRole, tokenExpirationInSeconds, privilegeExpirationInSeconds
)
console.log('Chat app with RTC and RTM:', appTokenWithPrivilege)
