// Copyright (c) 2014-2017 Agora.io, Inc.
//

#pragma once  // NOLINT(build/header_guard)

#include <memory>
#include <string>

#include "cpp/src/AccessToken2.h"
#include "cpp/src/RtcTokenBuilder2.h"

namespace agora {
namespace tools {

class ChatTokenBuilder2 {
 public:
  /**
   Builds an Chat User token.

   @param app_id The App ID issued to you by Agora.
   @param app_certificate Certificate of the application that you registered in
   the Agora Dashboard.
   @param user_id The user's id, must be unique.
   @param expire represented by the number of seconds elapsed since now. If, for
   example, you want to access the Agora Service within 10 minutes after the
   token is generated, set expire as 600(seconds). This value is the whole token expiration and the service
   privilege expiration. The whole token is invalid after this time.
   @return The Chat User token.
   */
  static std::string BuildUserToken(const std::string& app_id,
                                    const std::string& app_certificate,
                                    const std::string& user_id,
                                    uint32_t expire = 0);

  /**
   Builds an Chat App token.

   @param app_id The App ID issued to you by Agora.
   @param app_certificate Certificate of the application that you registered in
   the Agora Dashboard.
   @param expire represented by the number of seconds elapsed since now. If, for
   example, you want to access the Agora Service within 10 minutes after the
   token is generated, set expire as 600(seconds). This value is the whole token expiration and the service
   privilege expiration. The whole token is invalid after this time.
   @return The Chat App token.
   */
  static std::string BuildAppToken(const std::string& app_id,
                                   const std::string& app_certificate,
                                   uint32_t expire = 0);

  /**
   Builds a Chat user token with RTC and RTM privileges.

   @param app_id The App ID issued to you by Agora.
   @param app_certificate Certificate of the application that you registered in
   the Agora Dashboard.
   @param user_id The Chat user ID, which must be unique.
   @param channel_name The unique channel name for the AgoraRTC session. The
   string length must be less than 64 bytes. Supported characters are:
   - The 26 lowercase English letters: a to z.
   - The 26 uppercase English letters: A to Z.
   - The 10 digits: 0 to 9.
   - The space character.
   - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">",
     "?", "@", "[", "]", "^", "_", "{", "}", "|", "~", ",".
   @param rtc_account The RTC user's account, up to 255 bytes. Use the same
   account when joining the RTC channel.
   @param rtm_account The RTM user's account, up to 64 bytes. Use the same
   account when logging in to Signaling (RTM).
   @param rtc_role The role of the user in the RTC channel.
   - UserRole::kRolePublisher: Recommended for voice and video calls and live
     broadcasts. Grants the privileges to join the channel and publish audio,
     video, and data streams.
   - UserRole::kRoleSubscriber: Use for audience members in a live broadcast
     with co-host authentication enabled. The token grants only the privilege to
     join the channel. Without co-host authentication, subscribers have the same
     privileges as publishers.
   @param token_expire The number of seconds from token generation until the
   token expires. For example, set token_expire to 600 for 10 minutes. This
   value also sets the lifetime of the Chat user privilege and the RTM login
   privilege. The entire token becomes invalid after this time, even if an RTC
   privilege expires later.
   @param privilege_expire The number of seconds from token generation until the
   RTC join and publish privileges granted to this role expire. For example, set
   privilege_expire to 600 for 10 minutes. This value must not exceed
   token_expire. If it does, the RTC privileges expire with the token.
   @return The Chat user token with RTC and RTM privileges.
   */
  static std::string BuildUserTokenWithPrivilege(
      const std::string& app_id, const std::string& app_certificate,
      const std::string& user_id, const std::string& channel_name,
      const std::string& rtc_account, const std::string& rtm_account,
      UserRole rtc_role, uint32_t token_expire,
      uint32_t privilege_expire);

  /**
   Builds a Chat app token with RTC and RTM privileges.

   @param app_id The App ID issued to you by Agora.
   @param app_certificate Certificate of the application that you registered in
   the Agora Dashboard.
   @param channel_name The unique channel name for the AgoraRTC session. The
   string length must be less than 64 bytes. Supported characters are:
   - The 26 lowercase English letters: a to z.
   - The 26 uppercase English letters: A to Z.
   - The 10 digits: 0 to 9.
   - The space character.
   - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">",
     "?", "@", "[", "]", "^", "_", "{", "}", "|", "~", ",".
   @param rtc_account The RTC user's account, up to 255 bytes. Use the same
   account when joining the RTC channel.
   @param rtm_account The RTM user's account, up to 64 bytes. Use the same
   account when logging in to Signaling (RTM).
   @param rtc_role The role of the user in the RTC channel.
   - UserRole::kRolePublisher: Recommended for voice and video calls and live
     broadcasts. Grants the privileges to join the channel and publish audio,
     video, and data streams.
   - UserRole::kRoleSubscriber: Use for audience members in a live broadcast
     with co-host authentication enabled. The token grants only the privilege to
     join the channel. Without co-host authentication, subscribers have the same
     privileges as publishers.
   @param token_expire The number of seconds from token generation until the
   token expires. For example, set token_expire to 600 for 10 minutes. This
   value also sets the lifetime of the Chat app privilege and the RTM login
   privilege. The entire token becomes invalid after this time, even if an RTC
   privilege expires later.
   @param privilege_expire The number of seconds from token generation until the
   RTC join and publish privileges granted to this role expire. For example, set
   privilege_expire to 600 for 10 minutes. This value must not exceed
   token_expire. If it does, the RTC privileges expire with the token.
   @return The Chat app token with RTC and RTM privileges.
   */
  static std::string BuildAppTokenWithPrivilege(
      const std::string& app_id, const std::string& app_certificate,
      const std::string& channel_name, const std::string& rtc_account,
      const std::string& rtm_account, UserRole rtc_role,
      uint32_t token_expire, uint32_t privilege_expire);
};

inline std::string ChatTokenBuilder2::BuildUserToken(
    const std::string& app_id, const std::string& app_certificate,
    const std::string& user_id, uint32_t expire) {
  std::unique_ptr<Service> service(new ServiceChat(user_id));
  service->AddPrivilege(ServiceChat::kPrivilegeUser, expire);

  AccessToken2 generator(app_id, app_certificate, 0, expire);
  generator.AddService(std::move(service));

  return generator.Build();
}

inline std::string ChatTokenBuilder2::BuildAppToken(
    const std::string& app_id, const std::string& app_certificate,
    uint32_t expire) {
  std::unique_ptr<Service> service(new ServiceChat());
  service->AddPrivilege(ServiceChat::kPrivilegeApp, expire);

  AccessToken2 generator(app_id, app_certificate, 0, expire);
  generator.AddService(std::move(service));

  return generator.Build();
}

inline std::string ChatTokenBuilder2::BuildUserTokenWithPrivilege(
    const std::string& app_id, const std::string& app_certificate,
    const std::string& user_id, const std::string& channel_name,
    const std::string& rtc_account, const std::string& rtm_account,
    UserRole rtc_role, uint32_t token_expire,
    uint32_t privilege_expire) {
  std::unique_ptr<Service> service(new ServiceChat(user_id));
  service->AddPrivilege(ServiceChat::kPrivilegeUser, token_expire);

  AccessToken2 token(app_id, app_certificate, 0, token_expire);
  token.AddService(std::move(service));

  std::unique_ptr<Service> rtc_service(new ServiceRtc(channel_name, rtc_account));
  rtc_service->AddPrivilege(ServiceRtc::kPrivilegeJoinChannel, privilege_expire);
  if (rtc_role == UserRole::kRolePublisher) {
    rtc_service->AddPrivilege(ServiceRtc::kPrivilegePublishAudioStream, privilege_expire);
    rtc_service->AddPrivilege(ServiceRtc::kPrivilegePublishVideoStream, privilege_expire);
    rtc_service->AddPrivilege(ServiceRtc::kPrivilegePublishDataStream, privilege_expire);
  }
  token.AddService(std::move(rtc_service));

  std::unique_ptr<Service> rtm_service(new ServiceRtm(rtm_account));
  rtm_service->AddPrivilege(ServiceRtm::kPrivilegeLogin, token_expire);
  token.AddService(std::move(rtm_service));

  return token.Build();
}

inline std::string ChatTokenBuilder2::BuildAppTokenWithPrivilege(
    const std::string& app_id, const std::string& app_certificate,
    const std::string& channel_name, const std::string& rtc_account,
    const std::string& rtm_account, UserRole rtc_role,
    uint32_t token_expire, uint32_t privilege_expire) {
  std::unique_ptr<Service> service(new ServiceChat());
  service->AddPrivilege(ServiceChat::kPrivilegeApp, token_expire);

  AccessToken2 token(app_id, app_certificate, 0, token_expire);
  token.AddService(std::move(service));

  std::unique_ptr<Service> rtc_service(new ServiceRtc(channel_name, rtc_account));
  rtc_service->AddPrivilege(ServiceRtc::kPrivilegeJoinChannel, privilege_expire);
  if (rtc_role == UserRole::kRolePublisher) {
    rtc_service->AddPrivilege(ServiceRtc::kPrivilegePublishAudioStream, privilege_expire);
    rtc_service->AddPrivilege(ServiceRtc::kPrivilegePublishVideoStream, privilege_expire);
    rtc_service->AddPrivilege(ServiceRtc::kPrivilegePublishDataStream, privilege_expire);
  }
  token.AddService(std::move(rtc_service));

  std::unique_ptr<Service> rtm_service(new ServiceRtm(rtm_account));
  rtm_service->AddPrivilege(ServiceRtm::kPrivilegeLogin, token_expire);
  token.AddService(std::move(rtm_service));

  return token.Build();
}

}  // namespace tools
}  // namespace agora
