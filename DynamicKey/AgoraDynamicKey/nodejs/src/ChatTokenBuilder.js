const AccessToken = require('../src/AccessToken2').AccessToken2
const ServiceChat = require('../src/AccessToken2').ServiceChat
const ServiceRtc = require('../src/AccessToken2').ServiceRtc
const ServiceRtm = require('../src/AccessToken2').ServiceRtm
const Role = require('../src/RtcTokenBuilder2').Role

class ChatTokenBuilder {
    /**
     * Build the Chat user token.
     *
     * @param appId The App ID issued to you by Agora. Apply for a new App ID from
     * Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate Certificate of the application that you registered in
     * the Agora Dashboard. See Get an App Certificate.
     * @param userUuid The user's id, must be unique.
     * @param expire represented by the number of seconds elapsed since now. If, for example, you want to access the
     * Agora Service within 10 minutes after the token is generated, set expire as 600(seconds). This value is
     * the whole token expiration and the service privilege expiration. The whole token is invalid after this
     * time.
     * @return The Chat User token.
     */
    static buildUserToken(appId, appCertificate, userUuid, expire) {
        const token = new AccessToken(appId, appCertificate, null, expire)
        const serviceChat = new ServiceChat(userUuid)
        serviceChat.add_privilege(ServiceChat.kPrivilegeUser, expire)
        token.add_service(serviceChat)
        return token.build()
    }

    /**
     * Build the Chat App token.
     *
     * @param appId The App ID issued to you by Agora. Apply for a new App ID from
     * Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate Certificate of the application that you registered in
     * the Agora Dashboard. See Get an App Certificate.
     * @param expire represented by the number of seconds elapsed since now. If, for example, you want to access the
     * Agora Service within 10 minutes after the token is generated, set expire as 600(seconds). This value is
     * the whole token expiration and the service privilege expiration. The whole token is invalid after this
     * time.
     * @return The Chat App token.
     */
    static buildAppToken(appId, appCertificate, expire) {
        const token = new AccessToken(appId, appCertificate, null, expire)
        const serviceChat = new ServiceChat()
        serviceChat.add_privilege(ServiceChat.kPrivilegeApp, expire)
        token.add_service(serviceChat)
        return token.build()
    }

    /**
     * Builds a Chat user token with RTC and RTM privileges.
     *
     * @param appId The App ID issued to you by Agora. If you do not have an App ID, create one in Agora
     * Dashboard.
     * @param appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param userUuid The unique ID of the user in the Chat service.
     * @param channelName The unique channel name for the AgoraRTC session. The string length must be less than
     * 64 bytes. Supported characters are:
     * - The 26 lowercase English letters: a to z.
     * - The 26 uppercase English letters: A to Z.
     * - The 10 digits: 0 to 9.
     * - The space character.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^",
     *   "_", "{", "}", "|", "~", ",".
     * @param rtcAccount The RTC user's account, up to 255 bytes. Use the same account when joining the RTC
     * channel.
     * @param rtmAccount The RTM user's account, up to 64 bytes. Use the same account when logging in to
     * Signaling (RTM).
     * @param rtcRole The role of the user in the RTC channel.
     * - Role.PUBLISHER: Recommended for voice and video calls and live broadcasts. Grants the privileges to
     *   join the channel and publish audio, video, and data streams.
     * - Role.SUBSCRIBER: Use for audience members in a live broadcast with co-host authentication enabled. The
     *   token grants only the privilege to join the channel. Without co-host authentication, subscribers have
     *   the same privileges as publishers.
     * @param tokenExpire The number of seconds from token generation until the token expires. For example, set
     * tokenExpire to 600 for 10 minutes. This value also sets the lifetime of the Chat user privilege and the
     * RTM login privilege. The entire token becomes invalid after this time, even if an RTC privilege expires
     * later.
     * @param privilegeExpire The number of seconds from token generation until the RTC join and publish
     * privileges granted to this role expire. For example, set privilegeExpire to 600 for 10 minutes. This
     * value must not exceed tokenExpire. If it does, the RTC privileges expire with the token.
     *
     * @return The Chat user token with RTC and RTM privileges.
     */
    static buildUserTokenWithPrivilege(
        appId,
        appCertificate,
        userUuid,
        channelName,
        rtcAccount,
        rtmAccount,
        rtcRole,
        tokenExpire,
        privilegeExpire
    ) {
        const token = new AccessToken(appId, appCertificate, null, tokenExpire)
        const serviceChat = new ServiceChat(userUuid)
        serviceChat.add_privilege(ServiceChat.kPrivilegeUser, tokenExpire)
        token.add_service(serviceChat)

        const serviceRtc = new ServiceRtc(channelName, rtcAccount)
        serviceRtc.add_privilege(ServiceRtc.kPrivilegeJoinChannel, privilegeExpire)
        if (rtcRole === Role.PUBLISHER) {
            serviceRtc.add_privilege(ServiceRtc.kPrivilegePublishAudioStream, privilegeExpire)
            serviceRtc.add_privilege(ServiceRtc.kPrivilegePublishVideoStream, privilegeExpire)
            serviceRtc.add_privilege(ServiceRtc.kPrivilegePublishDataStream, privilegeExpire)
        }
        token.add_service(serviceRtc)

        const serviceRtm = new ServiceRtm(rtmAccount)
        serviceRtm.add_privilege(ServiceRtm.kPrivilegeLogin, tokenExpire)
        token.add_service(serviceRtm)

        return token.build()
    }

    /**
     * Builds a Chat app token with RTC and RTM privileges.
     *
     * @param appId The App ID issued to you by Agora. If you do not have an App ID, create one in Agora
     * Dashboard.
     * @param appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param channelName The unique channel name for the AgoraRTC session. The string length must be less than
     * 64 bytes. Supported characters are:
     * - The 26 lowercase English letters: a to z.
     * - The 26 uppercase English letters: A to Z.
     * - The 10 digits: 0 to 9.
     * - The space character.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^",
     *   "_", "{", "}", "|", "~", ",".
     * @param rtcAccount The RTC user's account, up to 255 bytes. Use the same account when joining the RTC
     * channel.
     * @param rtmAccount The RTM user's account, up to 64 bytes. Use the same account when logging in to
     * Signaling (RTM).
     * @param rtcRole The role of the user in the RTC channel.
     * - Role.PUBLISHER: Recommended for voice and video calls and live broadcasts. Grants the privileges to
     *   join the channel and publish audio, video, and data streams.
     * - Role.SUBSCRIBER: Use for audience members in a live broadcast with co-host authentication enabled. The
     *   token grants only the privilege to join the channel. Without co-host authentication, subscribers have
     *   the same privileges as publishers.
     * @param tokenExpire The number of seconds from token generation until the token expires. For example, set
     * tokenExpire to 600 for 10 minutes. This value also sets the lifetime of the Chat app privilege and the
     * RTM login privilege. The entire token becomes invalid after this time, even if an RTC privilege expires
     * later.
     * @param privilegeExpire The number of seconds from token generation until the RTC join and publish
     * privileges granted to this role expire. For example, set privilegeExpire to 600 for 10 minutes. This
     * value must not exceed tokenExpire. If it does, the RTC privileges expire with the token.
     *
     * @return The Chat app token with RTC and RTM privileges.
     */
    static buildAppTokenWithPrivilege(
        appId,
        appCertificate,
        channelName,
        rtcAccount,
        rtmAccount,
        rtcRole,
        tokenExpire,
        privilegeExpire
    ) {
        const token = new AccessToken(appId, appCertificate, null, tokenExpire)
        const serviceChat = new ServiceChat()
        serviceChat.add_privilege(ServiceChat.kPrivilegeApp, tokenExpire)
        token.add_service(serviceChat)

        const serviceRtc = new ServiceRtc(channelName, rtcAccount)
        serviceRtc.add_privilege(ServiceRtc.kPrivilegeJoinChannel, privilegeExpire)
        if (rtcRole === Role.PUBLISHER) {
            serviceRtc.add_privilege(ServiceRtc.kPrivilegePublishAudioStream, privilegeExpire)
            serviceRtc.add_privilege(ServiceRtc.kPrivilegePublishVideoStream, privilegeExpire)
            serviceRtc.add_privilege(ServiceRtc.kPrivilegePublishDataStream, privilegeExpire)
        }
        token.add_service(serviceRtc)

        const serviceRtm = new ServiceRtm(rtmAccount)
        serviceRtm.add_privilege(ServiceRtm.kPrivilegeLogin, tokenExpire)
        token.add_service(serviceRtm)

        return token.build()
    }
}

exports.ChatTokenBuilder = ChatTokenBuilder
