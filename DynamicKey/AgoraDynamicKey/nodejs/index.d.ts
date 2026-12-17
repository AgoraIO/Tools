/** Stores RTM2 resource-level permissions. */
export class Rtm2Permissions {
    static readonly kMessageChannels: number
    static readonly kStreamChannels: number
    static readonly kGroupChannels: number
    static readonly kServerGroups: number
    static readonly kUsers: number
    static readonly kRead: number
    static readonly kWrite: number

    details: { [resourceType: number]: { [permissionType: number]: string[] } }

    /** Adds or replaces resources for a resource and permission type. */
    add(resourceType: number, permissionType: number, resources: string[]): void
}

export namespace ApaasTokenBuilder {
    /**
     * build user room token
     * @param appId             The App ID issued to you by Agora. Apply for a new App ID from
     *                          Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate    Certificate of the application that you registered in
     *                          the Agora Dashboard. See Get an App Certificate.
     * @param roomUuid          The room's id, must be unique.
     * @param userUuid          The user's id, must be unique.
     * @param role              The user's role.
     * @param expire            represented by the number of seconds elapsed since now. If, for example, you want to access the
     *                          Agora Service within 10 minutes after the token is generated, set expire as
     *                          600(seconds). This value is the whole token expiration and the service
     *                          privilege expiration. The whole token is invalid after this time.
     * @return The user room token.
     */
    export function buildRoomUserToken(
        appId: string,
        appCertificate: string,
        roomUuid: string,
        userUuid: string | number,
        role: number,
        expire: number
    ): string

    /**
     * build user token
     * @param appId             The App ID issued to you by Agora. Apply for a new App ID from
     *                          Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate    Certificate of the application that you registered in
     *                          the Agora Dashboard. See Get an App Certificate.
     * @param userUuid          The user's id, must be unique.
     * @param expire            represented by the number of seconds elapsed since now. If, for example, you want to access the
     *                          Agora Service within 10 minutes after the token is generated, set expire as
     *                          600(seconds). This value is the whole token expiration and the service
     *                          privilege expiration. The whole token is invalid after this time.
     * @return The user token.
     */
    export function buildUserToken(
        appId: string,
        appCertificate: string,
        userUuid: string | number,
        expire: number
    ): string

    /**
     * build app token
     * @param appId          The App ID issued to you by Agora. Apply for a new App ID from
     *                       Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate Certificate of the application that you registered in
     *                       the Agora Dashboard. See Get an App Certificate.
     * @param expire         represented by the number of seconds elapsed since now. If, for example, you want to access the
     *                       Agora Service within 10 minutes after the token is generated, set expire as
     *                       600(seconds). This value is the whole token expiration and the service privilege
     *                       expiration. The whole token is invalid after this time.
     * @return The app token.
     */
    export function buildAppToken(appId: string, appCertificate: string, expire: number): string
}

export namespace ChatTokenBuilder {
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
     * @return The chat user token.
     */
    export function buildUserToken(
        appId: string,
        appCertificate: string,
        userId: string | number,
        expire: number
    ): string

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
     * @return The chat App token.
     */
    export function buildAppToken(appId: string, appCertificate: string, expire: number): string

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
     * - RtcRole.PUBLISHER: Recommended for voice and video calls and live broadcasts. Grants the privileges to
     *   join the channel and publish audio, video, and data streams.
     * - RtcRole.SUBSCRIBER: Use for audience members in a live broadcast with co-host authentication enabled.
     *   The token grants only the privilege to join the channel. Without co-host authentication, subscribers
     *   have the same privileges as publishers.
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
    export function buildUserTokenWithPrivilege(
        appId: string,
        appCertificate: string,
        userUuid: string,
        channelName: string,
        rtcAccount: string,
        rtmAccount: string,
        rtcRole: number,
        tokenExpire: number,
        privilegeExpire: number
    ): string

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
     * - RtcRole.PUBLISHER: Recommended for voice and video calls and live broadcasts. Grants the privileges to
     *   join the channel and publish audio, video, and data streams.
     * - RtcRole.SUBSCRIBER: Use for audience members in a live broadcast with co-host authentication enabled.
     *   The token grants only the privilege to join the channel. Without co-host authentication, subscribers
     *   have the same privileges as publishers.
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
    export function buildAppTokenWithPrivilege(
        appId: string,
        appCertificate: string,
        channelName: string,
        rtcAccount: string,
        rtmAccount: string,
        rtcRole: number,
        tokenExpire: number,
        privilegeExpire: number
    ): string
}

export namespace EducationTokenBuilder {
    /**
     * build user room token
     * @param appId             The App ID issued to you by Agora. Apply for a new App ID from
     *                          Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate    Certificate of the application that you registered in
     *                          the Agora Dashboard. See Get an App Certificate.
     * @param roomUuid          The room's id, must be unique.
     * @param userUuid          The user's id, must be unique.
     * @param role              The user's role.
     * @param expire            represented by the number of seconds elapsed since now. If, for example, you want to access the
     *                          Agora Service within 10 minutes after the token is generated, set expire as
     *                          600(seconds). This value is the whole token expiration and the service
     *                          privilege expiration. The whole token is invalid after this time.
     * @return The user room token.
     */
    export function buildRoomUserToken(
        appId: string,
        appCertificate: string,
        roomUuid: string,
        userUuid: string | number,
        role: number,
        expire: number
    ): string

    /**
     * build user token
     * @param appId             The App ID issued to you by Agora. Apply for a new App ID from
     *                          Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate    Certificate of the application that you registered in
     *                          the Agora Dashboard. See Get an App Certificate.
     * @param userUuid          The user's id, must be unique.
     * @param expire            represented by the number of seconds elapsed since now. If, for example, you want to access the
     *                          Agora Service within 10 minutes after the token is generated, set expire as
     *                          600(seconds). This value is the whole token expiration and the service
     *                          privilege expiration. The whole token is invalid after this time.
     * @return The user token.
     */
    export function buildUserToken(
        appId: string,
        appCertificate: string,
        userUuid: string | number,
        expire: number
    ): string

    /**
     * build app token
     * @param appId          The App ID issued to you by Agora. Apply for a new App ID from
     *                       Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate Certificate of the application that you registered in
     *                       the Agora Dashboard. See Get an App Certificate.
     * @param expire         represented by the number of seconds elapsed since now. If, for example, you want to access the
     *                       Agora Service within 10 minutes after the token is generated, set expire as
     *                       600(seconds). This value is the whole token expiration and the service privilege
     *                       expiration. The whole token is invalid after this time.
     * @return The app token.
     */
    export function buildAppToken(appId: string, appCertificate: string, expire: number): string
}

export namespace FpaTokenBuilder {
    /**
     * Build the FPA token.
     * @param appId The App ID issued to you by Agora. Apply for a new App ID from
     * Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate Certificate of the application that you registered in
     * the Agora Dashboard. See Get an App Certificate.
     * @return The FPA token. The token expires 24 hours after generation.
     */
    export function buildToken(appId: string, appCertificate: string): string
}

export namespace RtcRole {
    export const PUBLISHER: number
    export const SUBSCRIBER: number
}

export namespace RtcTokenBuilder {
    /**
     * Builds an RTC token using an Integer uid.
     * @param {*} appId  The App ID issued to you by Agora.
     * @param {*} appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param {*} channelName The unique channel name for the AgoraRTC session in the string format. The string length must be less than 64 bytes. Supported character scopes are:
     * - The 26 lowercase English letters: a to z.
     * - The 26 uppercase English letters: A to Z.
     * - The 10 digits: 0 to 9.
     * - The space.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param {*} uid User ID. A 32-bit unsigned integer with a value ranging from 1 to (2^32-1).
     * @param {*} role See #userRole.
     * - Role.PUBLISHER; RECOMMENDED. Use this role for a voice/video call or a live broadcast.
     * - Role.SUBSCRIBER: ONLY use this role if your live-broadcast scenario requires authentication for [Co-host](https://docs.agora.io/en/video-calling/get-started/authentication-workflow?#co-host-token-authentication). In order for this role to take effect, please contact our support team to enable authentication for Co-host for you. Otherwise, Role_Subscriber still has the same privileges as Role_Publisher.
     * @param {*} tokenExpire represented by the number of seconds elapsed since now. If, for example, you
     * want to access the Agora Service within 10 minutes after the token is generated, set tokenExpire as
     * 600(seconds). This is the whole token expiration. The whole token is invalid after this time, even if a
     * privilege expiration time is later.
     * @param {*} privilegeExpire represented by the number of seconds elapsed since now. If, for example, you
     * want to enable your privilege for 10 minutes, set privilegeExpire as 600(seconds). This value must not
     * exceed the token expiration value; otherwise, the privilege is limited by the token expiration time.
     * @return The RTC Token.
     */
    export function buildTokenWithUid(
        appId: string,
        appCertificate: string,
        channelName: string,
        uid: string | number,
        role: number,
        tokenExpire: number,
        privilegeExpire: number
    ): string

    /**
     * Builds an RTC token with account.
     * @param {*} appId  The App ID issued to you by Agora.
     * @param {*} appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param {*} channelName The unique channel name for the AgoraRTC session in the string format. The string length must be less than 64 bytes. Supported character scopes are:
     * - The 26 lowercase English letters: a to z.
     * - The 26 uppercase English letters: A to Z.
     * - The 10 digits: 0 to 9.
     * - The space.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param {*} account The user account.
     * @param {*} role See #userRole.
     * - Role.PUBLISHER; RECOMMENDED. Use this role for a voice/video call or a live broadcast.
     * - Role.SUBSCRIBER: ONLY use this role if your live-broadcast scenario requires authentication for [Co-host](https://docs.agora.io/en/video-calling/get-started/authentication-workflow?#co-host-token-authentication). In order for this role to take effect, please contact our support team to enable authentication for Co-host for you. Otherwise, Role_Subscriber still has the same privileges as Role_Publisher.
     * @param {*} tokenExpire represented by the number of seconds elapsed since now. If, for example, you
     * want to access the Agora Service within 10 minutes after the token is generated, set tokenExpire as
     * 600(seconds). This is the whole token expiration. The whole token is invalid after this time, even if a
     * privilege expiration time is later.
     * @param {*} privilegeExpire represented by the number of seconds elapsed since now. If, for example, you
     * want to enable your privilege for 10 minutes, set privilegeExpire as 600(seconds). This value must not
     * exceed the token expiration value; otherwise, the privilege is limited by the token expiration time.
     * @return The RTC Token.
     */
    export function buildTokenWithUserAccount(
        appId: string,
        appCertificate: string,
        channelName: string,
        account: string | number,
        role: number,
        tokenExpire: number,
        privilegeExpire: number
    ): string

    /**
     * Generates an RTC token with the specified privilege.
     *
     * This method supports generating a token with the following privileges:
     * - Joining an RTC channel.
     * - Publishing audio in an RTC channel.
     * - Publishing video in an RTC channel.
     * - Publishing data streams in an RTC channel.
     *
     * The privileges for publishing audio, video, and data streams in an RTC channel apply only if you have
     * enabled co-host authentication.
     *
     * A user can have multiple privileges. Each privilege is valid for a maximum of 24 hours.
     * The SDK triggers the onTokenPrivilegeWillExpire and onRequestToken callbacks when the token is about to expire
     * or has expired. The callbacks do not report the specific privilege affected, and you need to maintain
     * the respective timestamp for each privilege in your app logic. After receiving the callback, you need
     * to generate a new token, and then call renewToken to pass the new token to the SDK, or call joinChannel to re-join
     * the channel.
     *
     * @note
     * Agora recommends setting a reasonable timestamp for each privilege according to your scenario.
     * Suppose the expiration timestamp for joining the channel is set earlier than that for publishing audio.
     * When the token for joining the channel expires, the user is immediately kicked off the RTC channel
     * and cannot publish any audio stream, even though the timestamp for publishing audio has not expired.
     *
     * @param appId The App ID of your Agora project.
     * @param appCertificate The App Certificate of your Agora project.
     * @param channelName The unique channel name for the Agora RTC session in string format. The string length must be less than 64 bytes. The channel name may contain the following characters:
     * - All lowercase English letters: a to z.
     * - All uppercase English letters: A to Z.
     * - All numeric characters: 0 to 9.
     * - The space character.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param uid The user ID. A 32-bit unsigned integer with a value range from 1 to (2^32 - 1). It must be unique. Set uid as 0, if you do not want to authenticate the user ID, that is, any uid from the app client can join the channel.
     * @param tokenExpire represented by the number of seconds elapsed since now. If, for example, you want to access the
     * Agora Service within 10 minutes after the token is generated, set tokenExpire as 600(seconds). This is
     * the whole token expiration. The whole token is invalid after this time, even if a privilege expiration
     * time is later.
     * @param joinChannelPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to join channel and expect stay in the channel for 10 minutes, set
     * joinChannelPrivilegeExpire as 600(seconds). This value must not exceed the token expiration value;
     * otherwise, the privilege is limited by the token expiration time.
     * @param pubAudioPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to enable publish audio privilege for 10 minutes, set pubAudioPrivilegeExpire
     * as 600(seconds). This value must not exceed the token expiration value; otherwise, the privilege is
     * limited by the token expiration time.
     * @param pubVideoPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to enable publish video privilege for 10 minutes, set pubVideoPrivilegeExpire
     * as 600(seconds). This value must not exceed the token expiration value; otherwise, the privilege is
     * limited by the token expiration time.
     * @param pubDataStreamPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to enable publish data stream privilege for 10 minutes, set
     * pubDataStreamPrivilegeExpire as 600(seconds). This value must not exceed the token expiration value;
     * otherwise, the privilege is limited by the token expiration time.
     * @return The RTC Token
     */
    export function buildTokenWithUidAndPrivilege(
        appId: string,
        appCertificate: string,
        channelName: string,
        uid: string | number,
        tokenExpire: number,
        joinChannelPrivilegeExpire: number,
        pubAudioPrivilegeExpire: number,
        pubVideoPrivilegeExpire: number,
        pubDataStreamPrivilegeExpire: number
    ): string

    /**
     * Generates an RTC token with the specified privilege.
     *
     * This method supports generating a token with the following privileges:
     * - Joining an RTC channel.
     * - Publishing audio in an RTC channel.
     * - Publishing video in an RTC channel.
     * - Publishing data streams in an RTC channel.
     *
     * The privileges for publishing audio, video, and data streams in an RTC channel apply only if you have
     * enabled co-host authentication.
     *
     * A user can have multiple privileges. Each privilege is valid for a maximum of 24 hours.
     * The SDK triggers the onTokenPrivilegeWillExpire and onRequestToken callbacks when the token is about to expire
     * or has expired. The callbacks do not report the specific privilege affected, and you need to maintain
     * the respective timestamp for each privilege in your app logic. After receiving the callback, you need
     * to generate a new token, and then call renewToken to pass the new token to the SDK, or call joinChannel to re-join
     * the channel.
     *
     * @note
     * Agora recommends setting a reasonable timestamp for each privilege according to your scenario.
     * Suppose the expiration timestamp for joining the channel is set earlier than that for publishing audio.
     * When the token for joining the channel expires, the user is immediately kicked off the RTC channel
     * and cannot publish any audio stream, even though the timestamp for publishing audio has not expired.
     *
     * @param appId The App ID of your Agora project.
     * @param appCertificate The App Certificate of your Agora project.
     * @param channelName The unique channel name for the Agora RTC session in string format. The string length must be less than 64 bytes. The channel name may contain the following characters:
     * - All lowercase English letters: a to z.
     * - All uppercase English letters: A to Z.
     * - All numeric characters: 0 to 9.
     * - The space character.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param userAccount The user account.
     * @param tokenExpire represented by the number of seconds elapsed since now. If, for example, you want to access the
     * Agora Service within 10 minutes after the token is generated, set tokenExpire as 600(seconds). This is
     * the whole token expiration. The whole token is invalid after this time, even if a privilege expiration
     * time is later.
     * @param joinChannelPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to join channel and expect stay in the channel for 10 minutes, set
     * joinChannelPrivilegeExpire as 600(seconds). This value must not exceed the token expiration value;
     * otherwise, the privilege is limited by the token expiration time.
     * @param pubAudioPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to enable publish audio privilege for 10 minutes, set pubAudioPrivilegeExpire
     * as 600(seconds). This value must not exceed the token expiration value; otherwise, the privilege is
     * limited by the token expiration time.
     * @param pubVideoPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to enable publish video privilege for 10 minutes, set pubVideoPrivilegeExpire
     * as 600(seconds). This value must not exceed the token expiration value; otherwise, the privilege is
     * limited by the token expiration time.
     * @param pubDataStreamPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to enable publish data stream privilege for 10 minutes, set
     * pubDataStreamPrivilegeExpire as 600(seconds). This value must not exceed the token expiration value;
     * otherwise, the privilege is limited by the token expiration time.
     * @return The RTC Token.
     */
    export function BuildTokenWithUserAccountAndPrivilege(
        appId: string,
        appCertificate: string,
        channelName: string,
        account: string | number,
        tokenExpire: number,
        joinChannelPrivilegeExpire: number,
        pubAudioPrivilegeExpire: number,
        pubVideoPrivilegeExpire: number,
        pubDataStreamPrivilegeExpire: number
    ): string

    /**
     * Build an RTC and RTM token with account.
     * @param {*} appId  The App ID issued to you by Agora.
     * @param {*} appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param {*} channelName The unique channel name for the AgoraRTC session in the string format. The string length must be less than 64 bytes. Supported character scopes are:
     * - The 26 lowercase English letters: a to z.
     * - The 26 uppercase English letters: A to Z.
     * - The 10 digits: 0 to 9.
     * - The space.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param {*} account The user account.
     * @param {*} role See #userRole.
     * - Role.PUBLISHER; RECOMMENDED. Use this role for a voice/video call or a live broadcast.
     * - Role.SUBSCRIBER: ONLY use this role if your live-broadcast scenario requires authentication for [Co-host](https://docs.agora.io/en/video-calling/get-started/authentication-workflow?#co-host-token-authentication). In order for this role to take effect, please contact our support team to enable authentication for Co-host for you. Otherwise, Role_Subscriber still has the same privileges as Role_Publisher.
     * @param {*} tokenExpire represented by the number of seconds elapsed since now. If, for example, you
     * want to access the Agora Service within 10 minutes after the token is generated, set tokenExpire as
     * 600(seconds). This is the whole token expiration. The whole token is invalid after this time, even if a
     * privilege expiration time is later.
     * @param {*} privilegeExpire represented by the number of seconds elapsed since now. If, for example, you
     * want to enable your privilege for 10 minutes, set privilegeExpire as 600(seconds). This value must not
     * exceed the token expiration value; otherwise, the privilege is limited by the token expiration time.
     * @return The RTC and RTM Token.
     */
    export function buildTokenWithRtm(
        appId: string,
        appCertificate: string,
        channelName: string,
        account: string | number,
        role: number,
        tokenExpire: number,
        privilegeExpire: number
    ): string

    /**
     * Build an RTC and RTM token with account.
     * @param {*} appId  The App ID issued to you by Agora.
     * @param {*} appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param {*} channelName The unique channel name for the AgoraRTC session in the string format. The string length must be less than 64 bytes. Supported character scopes are:
     * - The 26 lowercase English letters: a to z.
     * - The 26 uppercase English letters: A to Z.
     * - The 10 digits: 0 to 9.
     * - The space.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param {*} rtcAccount The RTC user's account, max length is 255 Bytes.
     * @param {*} rtcRole See #userRole.
     * - Role.PUBLISHER; RECOMMENDED. Use this role for a voice/video call or a live broadcast.
     * - Role.SUBSCRIBER: ONLY use this role if your live-broadcast scenario requires authentication for [Co-host](https://docs.agora.io/en/video-calling/get-started/authentication-workflow?#co-host-token-authentication). In order for this role to take effect, please contact our support team to enable authentication for Co-host for you. Otherwise, Role_Subscriber still has the same privileges as Role_Publisher.
     * @param {*} rtcTokenExpire represented by the number of seconds elapsed since now. If, for example, you
     * want to access the Agora Service within 10 minutes after the token is generated, set rtcTokenExpire as
     * 600(seconds). This is the whole token expiration. The whole token is invalid after this time, even if a
     * privilege expiration time is later.
     * @param {*} joinChannelPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to join channel and expect stay in the channel for 10 minutes, set
     * joinChannelPrivilegeExpire as 600(seconds). This value must not exceed the token expiration value;
     * otherwise, the privilege is limited by the token expiration time.
     * @param {*} pubAudioPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to enable publish audio privilege for 10 minutes, set pubAudioPrivilegeExpire
     * as 600(seconds). This value must not exceed the token expiration value; otherwise, the privilege is
     * limited by the token expiration time.
     * @param {*} pubVideoPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to enable publish video privilege for 10 minutes, set pubVideoPrivilegeExpire
     * as 600(seconds). This value must not exceed the token expiration value; otherwise, the privilege is
     * limited by the token expiration time.
     * @param {*} pubDataStreamPrivilegeExpire represented by the number of seconds elapsed since now.
     * If, for example, you want to enable publish data stream privilege for 10 minutes, set
     * pubDataStreamPrivilegeExpire as 600(seconds). This value must not exceed the token expiration value;
     * otherwise, the privilege is limited by the token expiration time.
     * @param rtmUserId: The RTM user's account, max length is 255 Bytes.
     * @param rtmTokenExpire: represented by the number of seconds elapsed since now. If, for example,
     * you want to access the Agora Service within 10 minutes after the token is generated, set rtmTokenExpire
     * as 600(seconds). This value must not exceed the RTC token expiration value; otherwise, the RTM login
     * privilege is limited by the token expiration time.
     * * @return The RTC and RTM Token.
     */
    export function buildTokenWithRtm2(
        appId: string,
        appCertificate: string,
        channelName: string,
        rtcAccount: string | number,
        rtcRole: number,
        rtcTokenExpire: number,
        joinChannelPrivilegeExpire: number,
        pubAudioPrivilegeExpire: number,
        pubVideoPrivilegeExpire: number,
        pubDataStreamPrivilegeExpire: number,
        rtmUserId: string | number,
        rtmTokenExpire: number
    ): string
}

export namespace ConvoAITokenBuilder {
    /**
     * Builds a ConvoAI token with RTC and RTM services.
     * @param appId The App ID issued to you by Agora.
     * @param appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param channelName The unique channel name for the Agora RTC session in string format. The string length must be less than 64 bytes. The channel name may contain the following characters:
     * - All lowercase English letters: a to z.
     * - All uppercase English letters: A to Z.
     * - All numeric characters: 0 to 9.
     * - The space character.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param account The account used by both RTC and RTM, max length is 255 bytes.
     * @param tokenExpire Represented by the number of seconds elapsed since now. Defaults to 86400. This is
     * the whole token expiration. The whole token is invalid after this time, even if a privilege expiration
     * time is later.
     * @param privilegeExpire Represented by the number of seconds elapsed since now. Defaults to 0. This value
     * must not exceed tokenExpire; otherwise, the privilege is limited by the token expiration time.
     * @return The ConvoAI token.
     */
    export function buildToken(
        appId: string,
        appCertificate: string,
        channelName: string,
        account: string | number,
        tokenExpire?: number,
        privilegeExpire?: number
    ): string

    /**
     * Builds a ConvoAI token with RTC and RTM services.
     * @param appId The App ID issued to you by Agora.
     * @param appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param channelName The unique channel name for the Agora RTC session in string format. The string length must be less than 64 bytes. The channel name may contain the following characters:
     * - All lowercase English letters: a to z.
     * - All uppercase English letters: A to Z.
     * - All numeric characters: 0 to 9.
     * - The space character.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param rtcAccount The RTC user's account, max length is 255 bytes.
     * @param rtcRole RtcRole.PUBLISHER for a broadcaster or RtcRole.SUBSCRIBER for an audience member.
     * @param rtcTokenExpire Represented by the number of seconds elapsed since now. This is the whole token
     * expiration. The whole token is invalid after this time, even if a privilege expiration time is later.
     * @param joinChannelPrivilegeExpire Represented by the number of seconds elapsed since now. This value
     * must not exceed the token expiration value; otherwise, the privilege is limited by the token expiration
     * time.
     * @param pubAudioPrivilegeExpire Represented by the number of seconds elapsed since now. This value must
     * not exceed the token expiration value; otherwise, the privilege is limited by the token expiration
     * time.
     * @param pubVideoPrivilegeExpire Represented by the number of seconds elapsed since now. This value must
     * not exceed the token expiration value; otherwise, the privilege is limited by the token expiration
     * time.
     * @param pubDataStreamPrivilegeExpire Represented by the number of seconds elapsed since now. This value
     * must not exceed the token expiration value; otherwise, the privilege is limited by the token expiration
     * time.
     * @param rtmUserId The RTM user's account, max length is 255 bytes.
     * @param rtmTokenExpire Represented by the number of seconds elapsed since now. This value must not
     * exceed the RTC token expiration value; otherwise, the RTM login privilege is limited by the token
     * expiration time.
     * @return The ConvoAI token.
     */
    export function buildTokenWithPrivilege(
        appId: string,
        appCertificate: string,
        channelName: string,
        rtcAccount: string | number,
        rtcRole: number,
        rtcTokenExpire: number,
        joinChannelPrivilegeExpire: number,
        pubAudioPrivilegeExpire: number,
        pubVideoPrivilegeExpire: number,
        pubDataStreamPrivilegeExpire: number,
        rtmUserId: string | number,
        rtmTokenExpire: number
    ): string
}

export namespace SttTokenBuilder {
    /**
     * Builds an STT token with RTC and RTM services.
     * @param appId The App ID issued to you by Agora.
     * @param appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param channelName The unique channel name for the Agora RTC session in string format. The string length must be less than 64 bytes. The channel name may contain the following characters:
     * - All lowercase English letters: a to z.
     * - All uppercase English letters: A to Z.
     * - All numeric characters: 0 to 9.
     * - The space character.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param account The account used by both RTC and RTM, max length is 255 bytes.
     * @param tokenExpire Represented by the number of seconds elapsed since now. Defaults to 86400. This is
     * the whole token expiration. The whole token is invalid after this time, even if a privilege expiration
     * time is later.
     * @param privilegeExpire Represented by the number of seconds elapsed since now. Defaults to 0. This value
     * must not exceed tokenExpire; otherwise, the privilege is limited by the token expiration time.
     * @return The STT token.
     */
    export function buildToken(
        appId: string,
        appCertificate: string,
        channelName: string,
        account: string | number,
        tokenExpire?: number,
        privilegeExpire?: number
    ): string

    /**
     * Builds an STT token with RTC and RTM services.
     * @param appId The App ID issued to you by Agora.
     * @param appCertificate Certificate of the application that you registered in the Agora Dashboard.
     * @param channelName The unique channel name for the Agora RTC session in string format. The string length must be less than 64 bytes. The channel name may contain the following characters:
     * - All lowercase English letters: a to z.
     * - All uppercase English letters: A to Z.
     * - All numeric characters: 0 to 9.
     * - The space character.
     * - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_", " {", "}", "|", "~", ",".
     * @param rtcAccount The RTC user's account, max length is 255 bytes.
     * @param rtcRole RtcRole.PUBLISHER for a broadcaster or RtcRole.SUBSCRIBER for an audience member.
     * @param rtcTokenExpire Represented by the number of seconds elapsed since now. This is the whole token
     * expiration. The whole token is invalid after this time, even if a privilege expiration time is later.
     * @param joinChannelPrivilegeExpire Represented by the number of seconds elapsed since now. This value
     * must not exceed the token expiration value; otherwise, the privilege is limited by the token expiration
     * time.
     * @param pubAudioPrivilegeExpire Represented by the number of seconds elapsed since now. This value must
     * not exceed the token expiration value; otherwise, the privilege is limited by the token expiration
     * time.
     * @param pubVideoPrivilegeExpire Represented by the number of seconds elapsed since now. This value must
     * not exceed the token expiration value; otherwise, the privilege is limited by the token expiration
     * time.
     * @param pubDataStreamPrivilegeExpire Represented by the number of seconds elapsed since now. This value
     * must not exceed the token expiration value; otherwise, the privilege is limited by the token expiration
     * time.
     * @param rtmUserId The RTM user's account, max length is 255 bytes.
     * @param rtmTokenExpire Represented by the number of seconds elapsed since now. This value must not
     * exceed the RTC token expiration value; otherwise, the RTM login privilege is limited by the token
     * expiration time.
     * @return The STT token.
     */
    export function buildTokenWithPrivilege(
        appId: string,
        appCertificate: string,
        channelName: string,
        rtcAccount: string | number,
        rtcRole: number,
        rtcTokenExpire: number,
        joinChannelPrivilegeExpire: number,
        pubAudioPrivilegeExpire: number,
        pubVideoPrivilegeExpire: number,
        pubDataStreamPrivilegeExpire: number,
        rtmUserId: string | number,
        rtmTokenExpire: number
    ): string
}

export namespace RtmTokenBuilder {
    /**
     * Build the RTM token.
     *
     * @param appId The App ID issued to you by Agora. Apply for a new App ID from
     * Agora Dashboard if it is missing from your kit. See Get an App ID.
     * @param appCertificate Certificate of the application that you registered in
     * the Agora Dashboard. See Get an App Certificate.
     * @param userId The user's account, max length is 64 Bytes.
     * @param expire represented by the number of seconds elapsed since now. If, for example, you want to access the
     * Agora Service within 10 minutes after the token is generated, set expire as 600(seconds). This value is
     * the whole token expiration and the service privilege expiration. The whole token is invalid after this
     * time.
     * @return The RTM token.
     */
    export function buildToken(appId: string, appCertificate: string, userId: string | number, expire: number): string

    /**
     * Build an RTM2 token with resource-level permissions.
     *
     * This special interface requires Agora assistance for proper usage.
     *
     * @param appId The App ID issued to you by Agora.
     * @param appCertificate Certificate of the application registered in the Agora Dashboard.
     * @param userId The user's account, max length is 64 bytes.
     * @param permissions The RTM2 resource-level permissions.
     * @param expire The number of seconds from now before the token expires. This value is the whole token
     * expiration and the service privilege expiration. The whole token is invalid after this time.
     * @return The RTM2 token.
     */
    export function buildTokenWithPermissions(
        appId: string,
        appCertificate: string,
        userId: string | number,
        permissions: Rtm2Permissions,
        expire: number
    ): string
}
