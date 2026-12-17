local rtc_token_builder = require("agora_token.rtc_token_builder")
local chat_token_builder = require("agora_token.chat_token_builder")

-- Need to set environment variable AGORA_APP_ID
local app_id = os.getenv("AGORA_APP_ID") or ""
-- Need to set environment variable AGORA_APP_CERTIFICATE
local app_certificate = os.getenv("AGORA_APP_CERTIFICATE") or ""

local user_uuid = "2882341273"
local channel_name = "7d72365eb983485397e3e3f9d460bdda"
local rtc_account = "2882341273"
local rtm_account = "2882341273"
local rtc_role = rtc_token_builder.ROLE_PUBLISHER
local token_expiration_in_seconds = 3600
local privilege_expiration_in_seconds = 3600

print("App Id: " .. app_id)
print("App Certificate: " .. app_certificate)
if app_id == "" or app_certificate == "" then
    print("Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE")
    return
end

local status, token = pcall(function()
    return chat_token_builder.build_chat_app_token(app_id, app_certificate, token_expiration_in_seconds)
end)
if status then
    print("ChatAppToken: " .. token)
else
    print("Error: " .. token)
end

status, token = pcall(function()
    return chat_token_builder.build_chat_user_token(app_id, app_certificate, user_uuid, token_expiration_in_seconds)
end)
if status then
    print("ChatUserToken: " .. token)
else
    print("Error: " .. token)
end

status, token = pcall(function()
    return chat_token_builder.build_chat_user_token_with_privilege(
        app_id, app_certificate, user_uuid, channel_name, rtc_account, rtm_account,
        rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds)
end)

if status then
    print("Chat user with RTC and RTM: " .. token)
else
    print("Error: " .. token)
end

status, token = pcall(function()
    return chat_token_builder.build_chat_app_token_with_privilege(
        app_id, app_certificate, channel_name, rtc_account, rtm_account,
        rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds)
end)

if status then
    print("Chat app with RTC and RTM: " .. token)
else
    print("Error: " .. token)
end
