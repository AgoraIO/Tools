<?php
include("../src/ChatTokenBuilder2.php");

// Need to set environment variable AGORA_APP_ID
$appId = getenv("AGORA_APP_ID");
// Need to set environment variable AGORA_APP_CERTIFICATE
$appCertificate = getenv("AGORA_APP_CERTIFICATE");

$user = "2882341273";
$channelName = "7d72365eb983485397e3e3f9d460bdda";
$rtcAccount = "2882341273";
$rtmAccount = "2882341273";
$rtcRole = RtcTokenBuilder2::ROLE_PUBLISHER;
$tokenExpirationInSeconds = 3600;
$privilegeExpirationInSeconds = 3600;

echo "App Id: " . $appId . PHP_EOL;
echo "App Certificate: " . $appCertificate . PHP_EOL;
if ($appId == "" || $appCertificate == "") {
    echo "Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE" . PHP_EOL;
    exit;
}

$token = ChatTokenBuilder2::buildUserToken($appId, $appCertificate, $user, $tokenExpirationInSeconds);
echo 'Chat user token: ' . $token . PHP_EOL;

$token = ChatTokenBuilder2::buildAppToken($appId, $appCertificate, $tokenExpirationInSeconds);
echo 'Chat app token: ' . $token . PHP_EOL;

$token = ChatTokenBuilder2::buildUserTokenWithPrivilege(
    $appId, $appCertificate, $user, $channelName, $rtcAccount, $rtmAccount,
    $rtcRole, $tokenExpirationInSeconds, $privilegeExpirationInSeconds
);
echo 'Chat user with RTC and RTM: ' . $token . PHP_EOL;

$token = ChatTokenBuilder2::buildAppTokenWithPrivilege(
    $appId, $appCertificate, $channelName, $rtcAccount, $rtmAccount,
    $rtcRole, $tokenExpirationInSeconds, $privilegeExpirationInSeconds
);
echo 'Chat app with RTC and RTM: ' . $token . PHP_EOL;
