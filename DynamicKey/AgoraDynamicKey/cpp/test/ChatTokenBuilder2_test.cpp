// Copyright (c) 2014-2017 Agora.io, Inc.
//

// #define private public
// #define protected public

#include "../src/ChatTokenBuilder2.h"

#include <gtest/gtest.h>

#include "../src/AccessToken2.h"

using namespace agora::tools;

class ChatTokenBuilder2_test : public testing::Test {
 protected:
  // Initializes deterministic Chat token fields shared by the test cases.
  virtual void SetUp() override {
    app_id_ = "970CA35de60c44645bbae8a215061b33";
    app_cert_ = "5CFd2fd1755d40ecb72977518be15d3b";
    user_id_ = "test_user";
    expire_ = 600;
  }

  // Tests Chat user token generation, parsing, and signature validation.
  void TestChatTokenBuilderBuildUserToken() {
    std::string token = ChatTokenBuilder2::BuildUserToken(app_id_, app_cert_,
                                                          user_id_, expire_);

    AccessToken2 parser;
    bool parsed = parser.FromString(token);

    EXPECT_EQ(parser.signature_, parser.GenerateSignature(app_cert_));

    ASSERT_TRUE(parsed);
    EXPECT_EQ(parser.app_id_, app_id_);
    EXPECT_EQ(parser.expire_, expire_);
    EXPECT_EQ(parser.services_.size(), 1);

    Service *service = parser.services_.begin()->second.get();

    EXPECT_EQ(dynamic_cast<ServiceChat *>(service)->user_id_, user_id_);
    EXPECT_EQ(service->privileges_[ServiceChat::kPrivilegeUser], expire_);
  }

  // Tests Chat app token generation, parsing, and signature validation.
  void TestChatTokenBuilderBuildAppToken() {
    std::string token =
        ChatTokenBuilder2::BuildAppToken(app_id_, app_cert_, expire_);

    AccessToken2 parser;
    bool parsed = parser.FromString(token);

    EXPECT_EQ(parser.signature_, parser.GenerateSignature(app_cert_));

    ASSERT_TRUE(parsed);
    EXPECT_EQ(parser.app_id_, app_id_);
    EXPECT_EQ(parser.expire_, expire_);
    EXPECT_EQ(parser.services_.size(), 1);

    Service *service = parser.services_.begin()->second.get();

    EXPECT_EQ(service->privileges_[ServiceChat::kPrivilegeApp], expire_);
  }

  std::string app_id_;
  std::string app_cert_;
  std::string user_id_;
  uint32_t expire_;
};

// Tests Chat user token generation.
TEST_F(ChatTokenBuilder2_test, testChatTokenBuilderBuildUserToken) {
  TestChatTokenBuilderBuildUserToken();
}
// Tests Chat app token generation.
TEST_F(ChatTokenBuilder2_test, testChatTokenBuilderBuildAppToken) {
  TestChatTokenBuilderBuildAppToken();
}

TEST_F(ChatTokenBuilder2_test, BuildUserTokenWithPrivilege) {
  const auto token = ChatTokenBuilder2::BuildUserTokenWithPrivilege(
      app_id_, app_cert_, user_id_, "room", "rtc-user", "rtm-user",
      UserRole::kRolePublisher, expire_, 120);
  AccessToken2 parser;
  ASSERT_TRUE(parser.FromString(token));
  EXPECT_EQ(parser.signature_, parser.GenerateSignature(app_cert_));
  ASSERT_EQ(3u, parser.services_.size());
  ASSERT_EQ(1u, parser.services_.count(ServiceChat::kServiceType));
  ASSERT_EQ(1u, parser.services_.count(ServiceRtc::kServiceType));
  ASSERT_EQ(1u, parser.services_.count(ServiceRtm::kServiceType));
  auto& chat = parser.services_.find(ServiceChat::kServiceType)->second;
  auto& rtc = parser.services_.find(ServiceRtc::kServiceType)->second;
  auto& rtm = parser.services_.find(ServiceRtm::kServiceType)->second;
  EXPECT_EQ(expire_, chat->privileges_.at(ServiceChat::kPrivilegeUser));
  EXPECT_EQ(4u, rtc->privileges_.size());
  EXPECT_EQ(120u, rtc->privileges_.at(ServiceRtc::kPrivilegeJoinChannel));
  EXPECT_EQ(expire_, rtm->privileges_.at(ServiceRtm::kPrivilegeLogin));
}

TEST_F(ChatTokenBuilder2_test, BuildAppTokenWithPrivilege) {
  const auto token = ChatTokenBuilder2::BuildAppTokenWithPrivilege(
      app_id_, app_cert_, "room", "rtc-user", "rtm-user",
      UserRole::kRoleSubscriber, expire_, 120);
  AccessToken2 parser;
  ASSERT_TRUE(parser.FromString(token));
  EXPECT_EQ(parser.signature_, parser.GenerateSignature(app_cert_));
  ASSERT_EQ(3u, parser.services_.size());
  ASSERT_EQ(1u, parser.services_.count(ServiceChat::kServiceType));
  ASSERT_EQ(1u, parser.services_.count(ServiceRtc::kServiceType));
  ASSERT_EQ(1u, parser.services_.count(ServiceRtm::kServiceType));
  auto& chat = parser.services_.find(ServiceChat::kServiceType)->second;
  auto& rtc = parser.services_.find(ServiceRtc::kServiceType)->second;
  auto& rtm = parser.services_.find(ServiceRtm::kServiceType)->second;
  EXPECT_EQ(expire_, chat->privileges_.at(ServiceChat::kPrivilegeApp));
  EXPECT_EQ(1u, rtc->privileges_.size());
  EXPECT_EQ(120u, rtc->privileges_.at(ServiceRtc::kPrivilegeJoinChannel));
  EXPECT_EQ(expire_, rtm->privileges_.at(ServiceRtm::kPrivilegeLogin));
}
