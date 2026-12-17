local access_token = require("agora_token.access_token")
local rtc_token_builder = require("agora_token.rtc_token_builder")

-- Build the chat user token.
--
-- app_id: The App ID issued to you by Agora. Apply for a new App ID from
-- Agora Dashboard if it is missing from your kit. See Get an App ID.
-- app_certificate: Certificate of the application that you registered in
-- the Agora Dashboard. See Get an App Certificate.
-- user_uuid: The user's id, must be unique.
-- expire: represented by the number of seconds elapsed since now. If, for example, you want to access the
-- Agora Service within 10 minutes after the token is generated, set expire as 600(seconds). This value is the
-- whole token expiration and the service privilege expiration. The whole token is invalid after this time.
-- @return The Chat User token.
local function build_chat_user_token(app_id, app_certificate, user_uuid, expire)
    local token = access_token.new_access_token(app_id, app_certificate, expire)
    local service_chat = access_token.new_service_chat(user_uuid)
    service_chat.service:add_privilege(access_token.PRIVILEGE_CHAT_USER, expire)
    token:add_service(service_chat)

    return token:build()
end

-- Build the chat app token.
--
-- app_id: The App ID issued to you by Agora. Apply for a new App ID from
-- Agora Dashboard if it is missing from your kit. See Get an App ID.
-- app_certificate: Certificate of the application that you registered in
-- the Agora Dashboard. See Get an App Certificate.
-- expire: represented by the number of seconds elapsed since now. If, for example, you want to access the
-- Agora Service within 10 minutes after the token is generated, set expire as 600(seconds). This value is the
-- whole token expiration and the service privilege expiration. The whole token is invalid after this time.
-- @return The Chat App token.
local function build_chat_app_token(app_id, app_certificate, expire)
    local token = access_token.new_access_token(app_id, app_certificate, expire)

    local service_chat = access_token.new_service_chat("")
    service_chat.service:add_privilege(access_token.PRIVILEGE_CHAT_APP, expire)
    token:add_service(service_chat)

    return token:build()
end

-- Builds a Chat user token with RTC and RTM privileges.
--
-- app_id: The App ID issued to you by Agora. If you do not have an App ID, create one in Agora Dashboard.
-- app_certificate: Certificate of the application that you registered in the Agora Dashboard.
-- user_uuid: The unique ID of the user in the Chat service.
-- channel_name: The unique channel name for the AgoraRTC session. The string length must be less than 64 bytes.
-- Supported characters are:
-- - The 26 lowercase English letters: a to z.
-- - The 26 uppercase English letters: A to Z.
-- - The 10 digits: 0 to 9.
-- - The space character.
-- - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_",
--   "{", "}", "|", "~", ",".
-- rtc_account: The RTC user's account, up to 255 bytes. Use the same account when joining the RTC channel.
-- rtm_account: The RTM user's account, up to 64 bytes. Use the same account when logging in to Signaling (RTM).
-- rtc_role: The role of the user in the RTC channel.
-- - rtc_token_builder.ROLE_PUBLISHER: Recommended for voice and video calls and live broadcasts. Grants the
--   privileges to join the channel and publish audio, video, and data streams.
-- - rtc_token_builder.ROLE_SUBSCRIBER: Use for audience members in a live broadcast with co-host authentication
--   enabled. The token grants only the privilege to join the channel. Without co-host authentication,
--   subscribers have the same privileges as publishers.
-- token_expire: The number of seconds from token generation until the token expires. For example, set
-- token_expire to 600 for 10 minutes. This value also sets the lifetime of the Chat user privilege and the RTM
-- login privilege. The entire token becomes invalid after this time, even if an RTC privilege expires later.
-- privilege_expire: The number of seconds from token generation until the RTC join and publish privileges
-- granted to this role expire. For example, set privilege_expire to 600 for 10 minutes. This value must not
-- exceed token_expire. If it does, the RTC privileges expire with the token.
--
-- @return The Chat user token with RTC and RTM privileges.
local function build_chat_user_token_with_privilege(
    app_id, app_certificate, user_uuid, channel_name, rtc_account, rtm_account,
    rtc_role, token_expire, privilege_expire)
    local token = access_token.new_access_token(app_id, app_certificate, token_expire)
    local service_chat = access_token.new_service_chat(user_uuid)
    service_chat.service:add_privilege(access_token.PRIVILEGE_CHAT_USER, token_expire)
    token:add_service(service_chat)

    local service_rtc = access_token.new_service_rtc(channel_name, rtc_account)
    service_rtc.service:add_privilege(access_token.PRIVILEGE_JOIN_CHANNEL, privilege_expire)
    if rtc_role == rtc_token_builder.ROLE_PUBLISHER then
        service_rtc.service:add_privilege(access_token.PRIVILEGE_PUBLISH_AUDIO_STREAM, privilege_expire)
        service_rtc.service:add_privilege(access_token.PRIVILEGE_PUBLISH_VIDEO_STREAM, privilege_expire)
        service_rtc.service:add_privilege(access_token.PRIVILEGE_PUBLISH_DATA_STREAM, privilege_expire)
    end
    token:add_service(service_rtc)

    local service_rtm = access_token.new_service_rtm(rtm_account)
    service_rtm.service:add_privilege(access_token.PRIVILEGE_LOGIN, token_expire)
    token:add_service(service_rtm)

    return token:build()
end

-- Builds a Chat app token with RTC and RTM privileges.
--
-- app_id: The App ID issued to you by Agora. If you do not have an App ID, create one in Agora Dashboard.
-- app_certificate: Certificate of the application that you registered in the Agora Dashboard.
-- channel_name: The unique channel name for the AgoraRTC session. The string length must be less than 64 bytes.
-- Supported characters are:
-- - The 26 lowercase English letters: a to z.
-- - The 26 uppercase English letters: A to Z.
-- - The 10 digits: 0 to 9.
-- - The space character.
-- - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_",
--   "{", "}", "|", "~", ",".
-- rtc_account: The RTC user's account, up to 255 bytes. Use the same account when joining the RTC channel.
-- rtm_account: The RTM user's account, up to 64 bytes. Use the same account when logging in to Signaling (RTM).
-- rtc_role: The role of the user in the RTC channel.
-- - rtc_token_builder.ROLE_PUBLISHER: Recommended for voice and video calls and live broadcasts. Grants the
--   privileges to join the channel and publish audio, video, and data streams.
-- - rtc_token_builder.ROLE_SUBSCRIBER: Use for audience members in a live broadcast with co-host authentication
--   enabled. The token grants only the privilege to join the channel. Without co-host authentication,
--   subscribers have the same privileges as publishers.
-- token_expire: The number of seconds from token generation until the token expires. For example, set
-- token_expire to 600 for 10 minutes. This value also sets the lifetime of the Chat app privilege and the RTM
-- login privilege. The entire token becomes invalid after this time, even if an RTC privilege expires later.
-- privilege_expire: The number of seconds from token generation until the RTC join and publish privileges
-- granted to this role expire. For example, set privilege_expire to 600 for 10 minutes. This value must not
-- exceed token_expire. If it does, the RTC privileges expire with the token.
--
-- @return The Chat app token with RTC and RTM privileges.
local function build_chat_app_token_with_privilege(
    app_id, app_certificate, channel_name, rtc_account, rtm_account,
    rtc_role, token_expire, privilege_expire)
    local token = access_token.new_access_token(app_id, app_certificate, token_expire)

    local service_chat = access_token.new_service_chat("")
    service_chat.service:add_privilege(access_token.PRIVILEGE_CHAT_APP, token_expire)
    token:add_service(service_chat)

    local service_rtc = access_token.new_service_rtc(channel_name, rtc_account)
    service_rtc.service:add_privilege(access_token.PRIVILEGE_JOIN_CHANNEL, privilege_expire)
    if rtc_role == rtc_token_builder.ROLE_PUBLISHER then
        service_rtc.service:add_privilege(access_token.PRIVILEGE_PUBLISH_AUDIO_STREAM, privilege_expire)
        service_rtc.service:add_privilege(access_token.PRIVILEGE_PUBLISH_VIDEO_STREAM, privilege_expire)
        service_rtc.service:add_privilege(access_token.PRIVILEGE_PUBLISH_DATA_STREAM, privilege_expire)
    end
    token:add_service(service_rtc)

    local service_rtm = access_token.new_service_rtm(rtm_account)
    service_rtm.service:add_privilege(access_token.PRIVILEGE_LOGIN, token_expire)
    token:add_service(service_rtm)

    return token:build()
end

return {
    build_chat_user_token_with_privilege = build_chat_user_token_with_privilege,
    build_chat_app_token_with_privilege = build_chat_app_token_with_privilege,
    build_chat_user_token = build_chat_user_token,
    build_chat_app_token = build_chat_app_token,
}
