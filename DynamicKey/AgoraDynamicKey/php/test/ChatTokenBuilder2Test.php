<?php

require_once "../src/ChatTokenBuilder2.php";

class ChatTokenBuilder2Test
{
    public $appId = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
    public $appCertificate = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb";

    public function run()
    {
        $this->test_buildUserTokenWithPrivilege();
        $this->test_buildAppTokenWithPrivilege();
    }

    public function test_buildUserTokenWithPrivilege()
    {
        $token = ChatTokenBuilder2::buildUserTokenWithPrivilege(
            $this->appId, $this->appCertificate, "chat-user", "room", "rtc-user", "rtm-user",
            RtcTokenBuilder2::ROLE_PUBLISHER, 600, 120
        );
        $parsed = new AccessToken2();
        Util::assertEqual(true, $parsed->parse($token));
        Util::assertEqual(true, $parsed->verifySignature($this->appCertificate));
        $chat = $parsed->getServices(ServiceChat::SERVICE_TYPE)[0];
        $rtc = $parsed->getServices(ServiceRtc::SERVICE_TYPE)[0];
        $rtm = $parsed->getServices(ServiceRtm::SERVICE_TYPE)[0];
        Util::assertEqual(600, $chat->privileges[ServiceChat::PRIVILEGE_USER]);
        Util::assertEqual(4, count($rtc->privileges));
        Util::assertEqual(120, $rtc->privileges[ServiceRtc::PRIVILEGE_JOIN_CHANNEL]);
        Util::assertEqual(600, $rtm->privileges[ServiceRtm::PRIVILEGE_LOGIN]);
    }

    public function test_buildAppTokenWithPrivilege()
    {
        $token = ChatTokenBuilder2::buildAppTokenWithPrivilege(
            $this->appId, $this->appCertificate, "room", "rtc-user", "rtm-user",
            RtcTokenBuilder2::ROLE_SUBSCRIBER, 600, 120
        );
        $parsed = new AccessToken2();
        Util::assertEqual(true, $parsed->parse($token));
        Util::assertEqual(true, $parsed->verifySignature($this->appCertificate));
        $chat = $parsed->getServices(ServiceChat::SERVICE_TYPE)[0];
        $rtc = $parsed->getServices(ServiceRtc::SERVICE_TYPE)[0];
        $rtm = $parsed->getServices(ServiceRtm::SERVICE_TYPE)[0];
        Util::assertEqual(600, $chat->privileges[ServiceChat::PRIVILEGE_APP]);
        Util::assertEqual(1, count($rtc->privileges));
        Util::assertEqual(120, $rtc->privileges[ServiceRtc::PRIVILEGE_JOIN_CHANNEL]);
        Util::assertEqual(600, $rtm->privileges[ServiceRtm::PRIVILEGE_LOGIN]);
    }
}

$test = new ChatTokenBuilder2Test();
$test->run();
