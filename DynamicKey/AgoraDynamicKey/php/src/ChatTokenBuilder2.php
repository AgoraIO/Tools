<?php

require_once "AccessToken2.php";
require_once "RtcTokenBuilder2.php";

class ChatTokenBuilder2
{
    /**
     * Build the CHAT token.
     *
     * @param $appId :          The App ID issued to you by Agora. Apply for a new App ID from
     *                          Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param $appCertificate : Certificate of the application that you registered in
     *                          the Agora Dashboard. See Get an App Certificate.
     * @param $userId :         The user's unique id.
     * @param $expire :         represented by the number of seconds elapsed since now. If, for example, you want to access the
     *                          Agora Service within 10 minutes after the token is generated, set expire as
     *                          600(seconds). This value is the whole token expiration and the service
     *                          privilege expiration. The whole token is invalid after this time.
     * @return The Chat User token.
     */
    public static function buildUserToken($appId, $appCertificate, $userId, $expire)
    {
        $accessToken = new AccessToken2($appId, $appCertificate, $expire);
        $serviceChat = new ServiceChat($userId);

        $serviceChat->addPrivilege($serviceChat::PRIVILEGE_USER, $expire);
        $accessToken->addService($serviceChat);

        return $accessToken->build();
    }

    /**
     * Build the CHAT token.
     *
     * @param $appId :          The App ID issued to you by Agora. Apply for a new App ID from
     *                          Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param $appCertificate : Certificate of the application that you registered in
     *                          the Agora Dashboard. See Get an App Certificate.
     * @param $expire :         represented by the number of seconds elapsed since now. If, for example, you want to access the
     *                          Agora Service within 10 minutes after the token is generated, set expire as
     *                          600(seconds). This value is the whole token expiration and the service
     *                          privilege expiration. The whole token is invalid after this time.
     * @return The Chat App token.
     */
    public static function buildAppToken($appId, $appCertificate, $expire)
    {
        $accessToken = new AccessToken2($appId, $appCertificate, $expire);
        $serviceChat = new ServiceChat();

        $serviceChat->addPrivilege($serviceChat::PRIVILEGE_APP, $expire);
        $accessToken->addService($serviceChat);

        return $accessToken->build();
    }

    /**
     * Builds a Chat user token with RTC and RTM privileges.
     *
     * @param $appId :          The App ID issued to you by Agora. If you do not have an App ID, create one in
     *                          Agora Dashboard.
     * @param $appCertificate : Certificate of the application that you registered in the Agora Dashboard.
     * @param $userId :         The unique ID of the user in the Chat service.
     * @param $channelName :    The unique channel name for the AgoraRTC session. The string length must be less
     *                          than 64 bytes. Supported characters are:
     *                          - The 26 lowercase English letters: a to z.
     *                          - The 26 uppercase English letters: A to Z.
     *                          - The 10 digits: 0 to 9.
     *                          - The space character.
     *                          - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">",
     *                            "?", "@", "[", "]", "^", "_", "{", "}", "|", "~", ",".
     * @param $rtcAccount :     The RTC user's account, up to 255 bytes. Use the same account when joining the
     *                          RTC channel.
     * @param $rtmAccount :     The RTM user's account, up to 64 bytes. Use the same account when logging in to
     *                          Signaling (RTM).
     * @param $rtcRole :        The role of the user in the RTC channel.
     *                          - RtcTokenBuilder2::ROLE_PUBLISHER: Recommended for voice and video calls and
     *                            live broadcasts. Grants the privileges to join the channel and publish audio,
     *                            video, and data streams.
     *                          - RtcTokenBuilder2::ROLE_SUBSCRIBER: Use for audience members in a live
     *                            broadcast with co-host authentication enabled. The token grants only the
     *                            privilege to join the channel. Without co-host authentication, subscribers
     *                            have the same privileges as publishers.
     * @param $tokenExpire :    The number of seconds from token generation until the token expires. For
     *                          example, set tokenExpire to 600 for 10 minutes. This value also sets the
     *                          lifetime of the Chat user privilege and the RTM login privilege. The entire
     *                          token becomes invalid after this time, even if an RTC privilege expires later.
     * @param $privilegeExpire :The number of seconds from token generation until the RTC join and publish
     *                          privileges granted to this role expire. For example, set privilegeExpire to 600
     *                          for 10 minutes. This value must not exceed tokenExpire. If it does, the RTC
     *                          privileges expire with the token.
     * @return The Chat user token with RTC and RTM privileges.
     */
    public static function buildUserTokenWithPrivilege(
        $appId,
        $appCertificate,
        $userId,
        $channelName,
        $rtcAccount,
        $rtmAccount,
        $rtcRole,
        $tokenExpire,
        $privilegeExpire
    ) {
        $accessToken = new AccessToken2($appId, $appCertificate, $tokenExpire);
        $serviceChat = new ServiceChat($userId);

        $serviceChat->addPrivilege($serviceChat::PRIVILEGE_USER, $tokenExpire);
        $accessToken->addService($serviceChat);

        $serviceRtc = new ServiceRtc($channelName, $rtcAccount);

        $serviceRtc->addPrivilege(ServiceRtc::PRIVILEGE_JOIN_CHANNEL, $privilegeExpire);
        if ($rtcRole == RtcTokenBuilder2::ROLE_PUBLISHER) {
            $serviceRtc->addPrivilege(ServiceRtc::PRIVILEGE_PUBLISH_AUDIO_STREAM, $privilegeExpire);
            $serviceRtc->addPrivilege(ServiceRtc::PRIVILEGE_PUBLISH_VIDEO_STREAM, $privilegeExpire);
            $serviceRtc->addPrivilege(ServiceRtc::PRIVILEGE_PUBLISH_DATA_STREAM, $privilegeExpire);
        }
        $accessToken->addService($serviceRtc);

        $serviceRtm = new ServiceRtm($rtmAccount);
        $serviceRtm->addPrivilege(ServiceRtm::PRIVILEGE_LOGIN, $tokenExpire);
        $accessToken->addService($serviceRtm);

        return $accessToken->build();
    }

    /**
     * Builds a Chat app token with RTC and RTM privileges.
     *
     * @param $appId :          The App ID issued to you by Agora. If you do not have an App ID, create one in
     *                          Agora Dashboard.
     * @param $appCertificate : Certificate of the application that you registered in the Agora Dashboard.
     * @param $channelName :    The unique channel name for the AgoraRTC session. The string length must be less
     *                          than 64 bytes. Supported characters are:
     *                          - The 26 lowercase English letters: a to z.
     *                          - The 26 uppercase English letters: A to Z.
     *                          - The 10 digits: 0 to 9.
     *                          - The space character.
     *                          - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">",
     *                            "?", "@", "[", "]", "^", "_", "{", "}", "|", "~", ",".
     * @param $rtcAccount :     The RTC user's account, up to 255 bytes. Use the same account when joining the
     *                          RTC channel.
     * @param $rtmAccount :     The RTM user's account, up to 64 bytes. Use the same account when logging in to
     *                          Signaling (RTM).
     * @param $rtcRole :        The role of the user in the RTC channel.
     *                          - RtcTokenBuilder2::ROLE_PUBLISHER: Recommended for voice and video calls and
     *                            live broadcasts. Grants the privileges to join the channel and publish audio,
     *                            video, and data streams.
     *                          - RtcTokenBuilder2::ROLE_SUBSCRIBER: Use for audience members in a live
     *                            broadcast with co-host authentication enabled. The token grants only the
     *                            privilege to join the channel. Without co-host authentication, subscribers
     *                            have the same privileges as publishers.
     * @param $tokenExpire :    The number of seconds from token generation until the token expires. For
     *                          example, set tokenExpire to 600 for 10 minutes. This value also sets the
     *                          lifetime of the Chat app privilege and the RTM login privilege. The entire token
     *                          becomes invalid after this time, even if an RTC privilege expires later.
     * @param $privilegeExpire :The number of seconds from token generation until the RTC join and publish
     *                          privileges granted to this role expire. For example, set privilegeExpire to 600
     *                          for 10 minutes. This value must not exceed tokenExpire. If it does, the RTC
     *                          privileges expire with the token.
     * @return The Chat app token with RTC and RTM privileges.
     */
    public static function buildAppTokenWithPrivilege(
        $appId,
        $appCertificate,
        $channelName,
        $rtcAccount,
        $rtmAccount,
        $rtcRole,
        $tokenExpire,
        $privilegeExpire
    ) {
        $accessToken = new AccessToken2($appId, $appCertificate, $tokenExpire);
        $serviceChat = new ServiceChat();

        $serviceChat->addPrivilege($serviceChat::PRIVILEGE_APP, $tokenExpire);
        $accessToken->addService($serviceChat);

        $serviceRtc = new ServiceRtc($channelName, $rtcAccount);

        $serviceRtc->addPrivilege(ServiceRtc::PRIVILEGE_JOIN_CHANNEL, $privilegeExpire);
        if ($rtcRole == RtcTokenBuilder2::ROLE_PUBLISHER) {
            $serviceRtc->addPrivilege(ServiceRtc::PRIVILEGE_PUBLISH_AUDIO_STREAM, $privilegeExpire);
            $serviceRtc->addPrivilege(ServiceRtc::PRIVILEGE_PUBLISH_VIDEO_STREAM, $privilegeExpire);
            $serviceRtc->addPrivilege(ServiceRtc::PRIVILEGE_PUBLISH_DATA_STREAM, $privilegeExpire);
        }
        $accessToken->addService($serviceRtc);

        $serviceRtm = new ServiceRtm($rtmAccount);
        $serviceRtm->addPrivilege(ServiceRtm::PRIVILEGE_LOGIN, $tokenExpire);
        $accessToken->addService($serviceRtm);

        return $accessToken->build();
    }
}
