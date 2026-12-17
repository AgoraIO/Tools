// Copyright (c) 2014-2024 Agora.io, Inc.

#include <cstdlib>
#include <iostream>

#include "../src/ChatTokenBuilder2.h"

using namespace agora::tools;

int main(int argc, char const *argv[]) {
  (void)argc;
  (void)argv;

  // Need to set environment variable AGORA_APP_ID
  const char *env_app_id = getenv("AGORA_APP_ID");
  std::string app_id = env_app_id ? env_app_id : "";
  // Need to set environment variable AGORA_APP_CERTIFICATE
  const char *env_app_certificate = getenv("AGORA_APP_CERTIFICATE");
  std::string app_certificate = env_app_certificate ? env_app_certificate : "";

  std::string channel_name = "7d72365eb983485397e3e3f9d460bdda";
  std::string user_id = "test_user_id";
  std::string rtc_account = "2882341273";
  std::string rtm_account = "2882341273";
  UserRole rtc_role = UserRole::kRolePublisher;
  uint32_t token_expiration_in_seconds = 3600;
  uint32_t privilege_expiration_in_seconds = 3600;

  std::cout << "App Id:" << app_id << std::endl;
  std::cout << "App Certificate:" << app_certificate << std::endl;
  if (app_id == "" || app_certificate == "") {
    std::cout << "Need to set environment variable AGORA_APP_ID and "
                 "AGORA_APP_CERTIFICATE"
              << std::endl;
    return -1;
  }

  auto user_token = ChatTokenBuilder2::BuildUserToken(
      app_id, app_certificate, user_id, token_expiration_in_seconds);
  std::cout << "Chat User Token:" << user_token << std::endl;

  auto app_token = ChatTokenBuilder2::BuildAppToken(app_id, app_certificate,
                                                    token_expiration_in_seconds);
  std::cout << "Chat App Token:" << app_token << std::endl;

  auto user_token_with_privilege = ChatTokenBuilder2::BuildUserTokenWithPrivilege(
      app_id, app_certificate, user_id, channel_name, rtc_account, rtm_account,
      rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds);
  std::cout << "Chat user with RTC and RTM: " << user_token_with_privilege << std::endl;

  auto app_token_with_privilege = ChatTokenBuilder2::BuildAppTokenWithPrivilege(
      app_id, app_certificate, channel_name, rtc_account, rtm_account,
      rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds);
  std::cout << "Chat app with RTC and RTM: " << app_token_with_privilege << std::endl;

  return 0;
}
