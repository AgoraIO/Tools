import { ChatTokenBuilder } from '../src/ChatTokenBuilder.js'
import { AccessToken2, ServiceChat, ServiceRtc, ServiceRtm, kChatServiceType, kRtcServiceType, kRtmServiceType } from '../src/AccessToken2.js'
import { Role } from '../src/RtcTokenBuilder2.js'
import { assert, assertEquals } from 'https://deno.land/std/testing/asserts.ts'

const appId = 'a'.repeat(32)
const appCertificate = 'b'.repeat(32)
const userUuid = '2882341273'
const expire = 600

Deno.test('Chat-only tokens do not include RTC or RTM privileges', () => {
    const userToken = ChatTokenBuilder.buildUserToken(appId, appCertificate, userUuid, expire)
    const appToken = ChatTokenBuilder.buildAppToken(appId, appCertificate, expire)
    for (const [token, privilege] of [[userToken, ServiceChat.kPrivilegeUser], [appToken, ServiceChat.kPrivilegeApp]]) {
        const parsed = new AccessToken2('', '', 0, 0)
        assert(parsed.from_string(token))
        assert(parsed.verifySignature(appCertificate))
        assertEquals(parsed.getServices(kChatServiceType)[0].__privileges[privilege], expire)
        assertEquals(parsed.getServices(kRtcServiceType).length, 0)
        assertEquals(parsed.getServices(kRtmServiceType).length, 0)
    }
})

Deno.test('Chat user token with RTC and RTM', () => {
    const token = ChatTokenBuilder.buildUserTokenWithPrivilege(
        appId, appCertificate, userUuid, 'room', 'rtc-user', 'rtm-user', Role.PUBLISHER, expire, 120)
    const parsed = new AccessToken2('', '', 0, 0)
    assert(parsed.from_string(token))
    assert(parsed.verifySignature(appCertificate))
    const chat = parsed.getServices(kChatServiceType)[0]
    const rtc = parsed.getServices(kRtcServiceType)[0]
    const rtm = parsed.getServices(kRtmServiceType)[0]
    assertEquals(chat.__user_id, userUuid)
    assertEquals(chat.__privileges[ServiceChat.kPrivilegeUser], expire)
    assertEquals(Object.keys(chat.__privileges).length, 1)
    assertEquals(rtc.__uid, 'rtc-user')
    assertEquals(Object.keys(rtc.__privileges).length, 4)
    assertEquals(rtc.__privileges[ServiceRtc.kPrivilegeJoinChannel], 120)
    assertEquals(rtm.__user_id, 'rtm-user')
    assertEquals(rtm.__privileges[ServiceRtm.kPrivilegeLogin], expire)
})

Deno.test('Chat app token with RTC and RTM', () => {
    const token = ChatTokenBuilder.buildAppTokenWithPrivilege(
        appId, appCertificate, 'room', 'rtc-user', 'rtm-user', Role.SUBSCRIBER, expire, 120)
    const parsed = new AccessToken2('', '', 0, 0)
    assert(parsed.from_string(token))
    assert(parsed.verifySignature(appCertificate))
    const chat = parsed.getServices(kChatServiceType)[0]
    const rtc = parsed.getServices(kRtcServiceType)[0]
    const rtm = parsed.getServices(kRtmServiceType)[0]
    assertEquals(chat.__user_id, '')
    assertEquals(chat.__privileges[ServiceChat.kPrivilegeApp], expire)
    assertEquals(Object.keys(chat.__privileges).length, 1)
    assertEquals(rtc.__uid, 'rtc-user')
    assertEquals(Object.keys(rtc.__privileges).length, 1)
    assertEquals(rtc.__privileges[ServiceRtc.kPrivilegeJoinChannel], 120)
    assertEquals(rtm.__user_id, 'rtm-user')
    assertEquals(rtm.__privileges[ServiceRtm.kPrivilegeLogin], expire)
})
