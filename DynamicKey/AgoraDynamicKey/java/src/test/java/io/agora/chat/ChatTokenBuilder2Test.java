package io.agora.chat;

import io.agora.media.AccessToken2;
import io.agora.media.RtcTokenBuilder2;
import org.junit.Test;

import static org.junit.Assert.*;

/**
 * Tests Chat Token007 builder workflows.
 */
public class ChatTokenBuilder2Test {
    private String appId = "970CA35de60c44645bbae8a215061b33";
    private String appCertificate = "5CFd2fd1755d40ecb72977518be15d3b";
    private String userId = "test_user";
    private int expire = 600;

    /**
     * Verifies Chat user token generation and parsing.
     */
    @Test
    public void testBuildUserToken() {
        ChatTokenBuilder2 chatTokenBuilder = new ChatTokenBuilder2();
        String token = chatTokenBuilder.buildUserToken(appId, appCertificate, userId, expire);
        AccessToken2 accessToken = new AccessToken2();
        accessToken.parse(token);

        assertEquals(appId, accessToken.appId);
        assertEquals(expire, accessToken.expire);
        assertEquals(userId, ((AccessToken2.ServiceChat)accessToken.getServices(AccessToken2.SERVICE_TYPE_CHAT).get(0)).getUserId());
        assertEquals(expire, (int)accessToken.getServices(AccessToken2.SERVICE_TYPE_CHAT).get(0).getPrivileges().get(AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_USER.intValue));
    }

    /**
     * Verifies Chat application token generation and parsing.
     */
    @Test
    public void testBuildAppToken() {
        ChatTokenBuilder2 chatTokenBuilder = new ChatTokenBuilder2();
        String token = chatTokenBuilder.buildAppToken(appId, appCertificate, expire);
        AccessToken2 accessToken = new AccessToken2();
        accessToken.parse(token);

        assertEquals(appId, accessToken.appId);
        assertEquals(expire, accessToken.expire);
        assertEquals("", ((AccessToken2.ServiceChat)accessToken.getServices(AccessToken2.SERVICE_TYPE_CHAT).get(0)).getUserId());
        assertEquals(expire, (int)accessToken.getServices(AccessToken2.SERVICE_TYPE_CHAT).get(0).getPrivileges().get(AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_APP.intValue));
    }

    @Test
    public void testBuildUserTokenWithPrivilege() {
        String token = new ChatTokenBuilder2().buildUserTokenWithPrivilege(
                appId, appCertificate, userId, "room", "rtc-user", "rtm-user",
                RtcTokenBuilder2.Role.ROLE_PUBLISHER, expire, 120);
        AccessToken2 parsed = new AccessToken2();
        assertTrue(parsed.parse(token));
        assertTrue(parsed.verifySignature(appCertificate));
        AccessToken2.ServiceChat chat = (AccessToken2.ServiceChat) parsed.getServices(AccessToken2.SERVICE_TYPE_CHAT).get(0);
        assertEquals(userId, chat.getUserId());
        assertEquals(expire, (int) chat.getPrivileges().get(AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_USER.intValue));
        AccessToken2.Service rtc = parsed.getServices(AccessToken2.SERVICE_TYPE_RTC).get(0);
        assertEquals(4, rtc.getPrivileges().size());
        assertEquals(120, (int) rtc.getPrivileges().get(AccessToken2.PrivilegeRtc.PRIVILEGE_JOIN_CHANNEL.intValue));
        AccessToken2.Service rtm = parsed.getServices(AccessToken2.SERVICE_TYPE_RTM).get(0);
        assertEquals(expire, (int) rtm.getPrivileges().get(AccessToken2.PrivilegeRtm.PRIVILEGE_LOGIN.intValue));
    }

    @Test
    public void testBuildAppTokenWithPrivilege() {
        String token = new ChatTokenBuilder2().buildAppTokenWithPrivilege(
                appId, appCertificate, "room", "rtc-user", "rtm-user",
                RtcTokenBuilder2.Role.ROLE_SUBSCRIBER, expire, 120);
        AccessToken2 parsed = new AccessToken2();
        assertTrue(parsed.parse(token));
        assertTrue(parsed.verifySignature(appCertificate));
        AccessToken2.ServiceChat chat = (AccessToken2.ServiceChat) parsed.getServices(AccessToken2.SERVICE_TYPE_CHAT).get(0);
        assertEquals("", chat.getUserId());
        assertEquals(expire, (int) chat.getPrivileges().get(AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_APP.intValue));
        AccessToken2.Service rtc = parsed.getServices(AccessToken2.SERVICE_TYPE_RTC).get(0);
        assertEquals(1, rtc.getPrivileges().size());
        assertEquals(120, (int) rtc.getPrivileges().get(AccessToken2.PrivilegeRtc.PRIVILEGE_JOIN_CHANNEL.intValue));
        AccessToken2.Service rtm = parsed.getServices(AccessToken2.SERVICE_TYPE_RTM).get(0);
        assertEquals(expire, (int) rtm.getPrivileges().get(AccessToken2.PrivilegeRtm.PRIVILEGE_LOGIN.intValue));
    }
}
