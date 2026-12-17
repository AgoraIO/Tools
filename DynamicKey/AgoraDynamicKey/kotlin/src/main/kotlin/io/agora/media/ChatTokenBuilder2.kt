package io.agora.media

/** Builds Chat user and application Token007 tokens. */
class ChatTokenBuilder2 {
    /**
     * Build the CHAT user token.
     *
     * @param appId           The App ID issued to you by Agora. Apply for a new App ID from
     *                        Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate  Certificate of the application that you registered in
     *                        the Agora Dashboard. See Get an App Certificate.
     * @param userId          The user's id, must be unique.
     * @param expire          represented by the number of seconds elapsed since now. If, for example,
     *                        you want to access the Agora Service within 10 minutes after the token is
     *                        generated, set expire as 600(seconds). This value is the whole token
     *                        expiration and the service privilege expiration. The whole token is invalid
     *                        after this time.
     * @return The Chat User token.
     */
    fun buildUserToken(appId: String, appCertificate: String, userId: String, expire: Int): String {
        val accessToken = AccessToken2(appId, appCertificate, expire)
        val serviceChat = AccessToken2.ServiceChat(userId)
        serviceChat.addPrivilegeChat(AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_USER, expire)
        accessToken.addService(serviceChat)

        return try {
            accessToken.build()
        } catch (e: Exception) {
            e.printStackTrace()
            ""
        }
    }

    /**
     * Build the CHAT app token.
     *
     * @param appId           The App ID issued to you by Agora. Apply for a new App ID from
     *                        Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate  Certificate of the application that you registered in
     *                        the Agora Dashboard. See Get an App Certificate.
     * @param expire          represented by the number of seconds elapsed since now. If, for example,
     *                        you want to access the Agora Service within 10 minutes after the token is
     *                        generated, set expire as 600(seconds). This value is the whole token
     *                        expiration and the service privilege expiration. The whole token is invalid
     *                        after this time.
     * @return The Chat App token.
     */
    fun buildAppToken(appId: String, appCertificate: String, expire: Int): String {
        val accessToken = AccessToken2(appId, appCertificate, expire)
        val serviceChat = AccessToken2.ServiceChat()
        serviceChat.addPrivilegeChat(AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_APP, expire)
        accessToken.addService(serviceChat)

        return try {
            accessToken.build()
        } catch (e: Exception) {
            e.printStackTrace()
            ""
        }
    }

    /**
     * Builds a Chat user token with RTC and RTM privileges.
     *
     * @param appId            The App ID issued to you by Agora. If you do not have an App ID, create one in
     *                         Agora Dashboard.
     * @param appCertificate   Certificate of the application that you registered in the Agora Dashboard.
     * @param userId           The unique ID of the user in the Chat service.
     * @param channelName      The unique channel name for the AgoraRTC session. The string length must be less
     *                         than 64 bytes. Supported characters are:
     *                         - The 26 lowercase English letters: a to z.
     *                         - The 26 uppercase English letters: A to Z.
     *                         - The 10 digits: 0 to 9.
     *                         - The space character.
     *                         - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?",
     *                           "@", "[", "]", "^", "_", "{", "}", "|", "~", ",".
     * @param rtcAccount       The RTC user's account, up to 255 bytes. Use the same account when joining the
     *                         RTC channel.
     * @param rtmAccount       The RTM user's account, up to 64 bytes. Use the same account when logging in to
     *                         Signaling (RTM).
     * @param rtcRole          The role of the user in the RTC channel.
     *                         - ROLE_PUBLISHER: Recommended for voice and video calls and live broadcasts.
     *                           Grants the privileges to join the channel and publish audio, video, and data
     *                           streams.
     *                         - ROLE_SUBSCRIBER: Use for audience members in a live broadcast with co-host
     *                           authentication enabled. The token grants only the privilege to join the
     *                           channel. Without co-host authentication, subscribers have the same privileges
     *                           as publishers.
     * @param tokenExpire      The number of seconds from token generation until the token expires. For example,
     *                         set tokenExpire to 600 for 10 minutes. This value also sets the lifetime of the
     *                         Chat user privilege and the RTM login privilege. The entire token becomes invalid
     *                         after this time, even if an RTC privilege expires later.
     * @param privilegeExpire  The number of seconds from token generation until the RTC join and publish
     *                         privileges granted to this role expire. For example, set privilegeExpire to 600
     *                         for 10 minutes. This value must not exceed tokenExpire. If it does, the RTC
     *                         privileges expire with the token.
     * @return The Chat user token with RTC and RTM privileges.
     */
    fun buildUserTokenWithPrivilege(
        appId: String,
        appCertificate: String,
        userId: String,
        channelName: String,
        rtcAccount: String,
        rtmAccount: String,
        rtcRole: RtcTokenBuilder2.Role,
        tokenExpire: Int,
        privilegeExpire: Int
    ): String {
        val accessToken = AccessToken2(appId, appCertificate, tokenExpire)
        val serviceChat = AccessToken2.ServiceChat(userId)
        serviceChat.addPrivilegeChat(AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_USER, tokenExpire)
        accessToken.addService(serviceChat)

        val serviceRtc = AccessToken2.ServiceRtc(channelName, rtcAccount)
        serviceRtc.addPrivilegeRtc(AccessToken2.PrivilegeRtc.PRIVILEGE_JOIN_CHANNEL, privilegeExpire)
        if (rtcRole == RtcTokenBuilder2.Role.ROLE_PUBLISHER) {
            serviceRtc.addPrivilegeRtc(AccessToken2.PrivilegeRtc.PRIVILEGE_PUBLISH_AUDIO_STREAM, privilegeExpire)
            serviceRtc.addPrivilegeRtc(AccessToken2.PrivilegeRtc.PRIVILEGE_PUBLISH_VIDEO_STREAM, privilegeExpire)
            serviceRtc.addPrivilegeRtc(AccessToken2.PrivilegeRtc.PRIVILEGE_PUBLISH_DATA_STREAM, privilegeExpire)
        }
        accessToken.addService(serviceRtc)

        val serviceRtm = AccessToken2.ServiceRtm(rtmAccount)
        serviceRtm.addPrivilegeRtm(AccessToken2.PrivilegeRtm.PRIVILEGE_LOGIN, tokenExpire)
        accessToken.addService(serviceRtm)

        return try {
            accessToken.build()
        } catch (e: Exception) {
            e.printStackTrace()
            ""
        }
    }

    /**
     * Builds a Chat app token with RTC and RTM privileges.
     *
     * @param appId            The App ID issued to you by Agora. If you do not have an App ID, create one in
     *                         Agora Dashboard.
     * @param appCertificate   Certificate of the application that you registered in the Agora Dashboard.
     * @param channelName      The unique channel name for the AgoraRTC session. The string length must be less
     *                         than 64 bytes. Supported characters are:
     *                         - The 26 lowercase English letters: a to z.
     *                         - The 26 uppercase English letters: A to Z.
     *                         - The 10 digits: 0 to 9.
     *                         - The space character.
     *                         - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?",
     *                           "@", "[", "]", "^", "_", "{", "}", "|", "~", ",".
     * @param rtcAccount       The RTC user's account, up to 255 bytes. Use the same account when joining the
     *                         RTC channel.
     * @param rtmAccount       The RTM user's account, up to 64 bytes. Use the same account when logging in to
     *                         Signaling (RTM).
     * @param rtcRole          The role of the user in the RTC channel.
     *                         - ROLE_PUBLISHER: Recommended for voice and video calls and live broadcasts.
     *                           Grants the privileges to join the channel and publish audio, video, and data
     *                           streams.
     *                         - ROLE_SUBSCRIBER: Use for audience members in a live broadcast with co-host
     *                           authentication enabled. The token grants only the privilege to join the
     *                           channel. Without co-host authentication, subscribers have the same privileges
     *                           as publishers.
     * @param tokenExpire      The number of seconds from token generation until the token expires. For example,
     *                         set tokenExpire to 600 for 10 minutes. This value also sets the lifetime of the
     *                         Chat app privilege and the RTM login privilege. The entire token becomes invalid
     *                         after this time, even if an RTC privilege expires later.
     * @param privilegeExpire  The number of seconds from token generation until the RTC join and publish
     *                         privileges granted to this role expire. For example, set privilegeExpire to 600
     *                         for 10 minutes. This value must not exceed tokenExpire. If it does, the RTC
     *                         privileges expire with the token.
     * @return The Chat app token with RTC and RTM privileges.
     */
    fun buildAppTokenWithPrivilege(
        appId: String,
        appCertificate: String,
        channelName: String,
        rtcAccount: String,
        rtmAccount: String,
        rtcRole: RtcTokenBuilder2.Role,
        tokenExpire: Int,
        privilegeExpire: Int
    ): String {
        val accessToken = AccessToken2(appId, appCertificate, tokenExpire)
        val serviceChat = AccessToken2.ServiceChat()
        serviceChat.addPrivilegeChat(AccessToken2.PrivilegeChat.PRIVILEGE_CHAT_APP, tokenExpire)
        accessToken.addService(serviceChat)

        val serviceRtc = AccessToken2.ServiceRtc(channelName, rtcAccount)
        serviceRtc.addPrivilegeRtc(AccessToken2.PrivilegeRtc.PRIVILEGE_JOIN_CHANNEL, privilegeExpire)
        if (rtcRole == RtcTokenBuilder2.Role.ROLE_PUBLISHER) {
            serviceRtc.addPrivilegeRtc(AccessToken2.PrivilegeRtc.PRIVILEGE_PUBLISH_AUDIO_STREAM, privilegeExpire)
            serviceRtc.addPrivilegeRtc(AccessToken2.PrivilegeRtc.PRIVILEGE_PUBLISH_VIDEO_STREAM, privilegeExpire)
            serviceRtc.addPrivilegeRtc(AccessToken2.PrivilegeRtc.PRIVILEGE_PUBLISH_DATA_STREAM, privilegeExpire)
        }
        accessToken.addService(serviceRtc)

        val serviceRtm = AccessToken2.ServiceRtm(rtmAccount)
        serviceRtm.addPrivilegeRtm(AccessToken2.PrivilegeRtm.PRIVILEGE_LOGIN, tokenExpire)
        accessToken.addService(serviceRtm)

        return try {
            accessToken.build()
        } catch (e: Exception) {
            e.printStackTrace()
            ""
        }
    }
}
