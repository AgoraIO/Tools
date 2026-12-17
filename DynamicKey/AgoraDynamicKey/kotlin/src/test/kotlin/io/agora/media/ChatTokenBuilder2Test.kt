package io.agora.media

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/** Tests Chat user and application token builders. */
class ChatTokenBuilder2Test {
    /** Builds and verifies Chat user and application tokens. */
    @Test
    fun buildsUserAndApplicationTokens() {
        val builder = ChatTokenBuilder2()
        val userService = parseChatService(builder.buildUserToken(APP_ID, APP_CERTIFICATE, USER_ID, EXPIRE))
        assertEquals(USER_ID, userService.userId)
        assertEquals(EXPIRE, userService.privileges[AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_USER.intValue])

        val appService = parseChatService(builder.buildAppToken(APP_ID, APP_CERTIFICATE, EXPIRE))
        assertEquals("", appService.userId)
        assertEquals(EXPIRE, appService.privileges[AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_APP.intValue])
    }

    @Test
    fun buildsUserTokenWithPrivilege() {
        val token = ChatTokenBuilder2().buildUserTokenWithPrivilege(
            APP_ID, APP_CERTIFICATE, USER_ID, "room", "rtc-user", "rtm-user",
            RtcTokenBuilder2.Role.ROLE_PUBLISHER, EXPIRE, 120
        )
        val parsed = AccessToken2()
        assertTrue(parsed.parse(token))
        assertTrue(parsed.verifySignature(APP_CERTIFICATE))
        val chat = parsed.getServices(AccessToken2.SERVICE_TYPE_CHAT).single() as AccessToken2.ServiceChat
        assertEquals(USER_ID, chat.userId)
        assertEquals(EXPIRE, chat.privileges[AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_USER.intValue])
        val rtc = parsed.getServices(AccessToken2.SERVICE_TYPE_RTC).single()
        assertEquals(4, rtc.privileges.size)
        assertEquals(120, rtc.privileges[AccessToken2.PrivilegeRtc.PRIVILEGE_JOIN_CHANNEL.intValue])
        val rtm = parsed.getServices(AccessToken2.SERVICE_TYPE_RTM).single()
        assertEquals(EXPIRE, rtm.privileges[AccessToken2.PrivilegeRtm.PRIVILEGE_LOGIN.intValue])
    }

    @Test
    fun buildsAppTokenWithPrivilege() {
        val token = ChatTokenBuilder2().buildAppTokenWithPrivilege(
            APP_ID, APP_CERTIFICATE, "room", "rtc-user", "rtm-user",
            RtcTokenBuilder2.Role.ROLE_SUBSCRIBER, EXPIRE, 120
        )
        val parsed = AccessToken2()
        assertTrue(parsed.parse(token))
        assertTrue(parsed.verifySignature(APP_CERTIFICATE))
        val chat = parsed.getServices(AccessToken2.SERVICE_TYPE_CHAT).single() as AccessToken2.ServiceChat
        assertEquals("", chat.userId)
        assertEquals(EXPIRE, chat.privileges[AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_APP.intValue])
        val rtc = parsed.getServices(AccessToken2.SERVICE_TYPE_RTC).single()
        assertEquals(1, rtc.privileges.size)
        assertEquals(120, rtc.privileges[AccessToken2.PrivilegeRtc.PRIVILEGE_JOIN_CHANNEL.intValue])
        val rtm = parsed.getServices(AccessToken2.SERVICE_TYPE_RTM).single()
        assertEquals(EXPIRE, rtm.privileges[AccessToken2.PrivilegeRtm.PRIVILEGE_LOGIN.intValue])
    }
    /** Parses and verifies a generated Chat token. */
    private fun parseChatService(token: String): AccessToken2.ServiceChat {
        val parser = AccessToken2()
        assertTrue(parser.parse(token))
        assertTrue(parser.verifySignature(APP_CERTIFICATE))
        return parser.getServices(AccessToken2.SERVICE_TYPE_CHAT)[0] as AccessToken2.ServiceChat
    }

    private companion object {
        const val APP_ID = "970CA35de60c44645bbae8a215061b33"
        const val APP_CERTIFICATE = "5CFd2fd1755d40ecb72977518be15d3b"
        const val USER_ID = "test_user"
        const val EXPIRE = 600
    }
}
