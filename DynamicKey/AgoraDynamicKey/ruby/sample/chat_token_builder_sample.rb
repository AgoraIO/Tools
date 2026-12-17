require_relative '../lib/dynamic_key2'

# Need to set environment variable AGORA_APP_ID
app_id = ENV['AGORA_APP_ID']
# Need to set environment variable AGORA_APP_CERTIFICATE
app_certificate = ENV['AGORA_APP_CERTIFICATE']

user_id = '2882341273'
channel_name = '7d72365eb983485397e3e3f9d460bdda'
rtc_account = '2882341273'
rtm_account = '2882341273'
rtc_role = AgoraDynamicKey2::RtcTokenBuilder::ROLE_PUBLISHER
token_expiration_in_seconds = 3600
privilege_expiration_in_seconds = 3600

puts "App Id: #{app_id}"
puts "App Certificate: #{app_certificate}"
if !app_id || app_id == '' || !app_certificate || app_certificate == ''
  puts 'Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE'
  exit
end

token = AgoraDynamicKey2::ChatTokenBuilder.build_user_token(app_id, app_certificate, user_id,
                                                            token_expiration_in_seconds)
puts "Chat user token : #{token}"

token = AgoraDynamicKey2::ChatTokenBuilder.build_app_token(app_id, app_certificate, token_expiration_in_seconds)
puts "Chat app token: #{token}"

token = AgoraDynamicKey2::ChatTokenBuilder.build_user_token_with_privilege(
  app_id, app_certificate, user_id, channel_name, rtc_account, rtm_account,
  rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds
)
puts "Chat user with RTC and RTM: #{token}"

token = AgoraDynamicKey2::ChatTokenBuilder.build_app_token_with_privilege(
  app_id, app_certificate, channel_name, rtc_account, rtm_account,
  rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds
)
puts "Chat app with RTC and RTM: #{token}"
