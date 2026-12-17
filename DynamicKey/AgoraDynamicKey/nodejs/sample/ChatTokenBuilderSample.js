const Role = require("../src/RtcTokenBuilder2").Role;
const ChatTokenBuilder = require("../src/ChatTokenBuilder").ChatTokenBuilder;

// Need to set environment variable AGORA_APP_ID
const appId = process.env.AGORA_APP_ID;
// Need to set environment variable AGORA_APP_CERTIFICATE
const appCertificate = process.env.AGORA_APP_CERTIFICATE;

const userUuid = "a7180cb0-1d4a-11ed-9210-89ff47c9da5e";
const channelName = "7d72365eb983485397e3e3f9d460bdda";
const rtcAccount = "2882341273";
const rtmAccount = "2882341273";
const rtcRole = Role.PUBLISHER;
const tokenExpirationInSeconds = 3600;
const privilegeExpirationInSeconds = 3600;

console.log("App Id:", appId);
console.log("App Certificate:", appCertificate);
if (appId == undefined || appId == "" || appCertificate == undefined || appCertificate == "") {
    console.log("Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE");
    process.exit(1);
}

const userToken = ChatTokenBuilder.buildUserToken(appId, appCertificate, userUuid, tokenExpirationInSeconds);
console.log("Chat User Token:", userToken);

const appToken = ChatTokenBuilder.buildAppToken(appId, appCertificate, tokenExpirationInSeconds);
console.log("Chat App Token:", appToken);

const userTokenWithPrivilege = ChatTokenBuilder.buildUserTokenWithPrivilege(
    appId, appCertificate, userUuid, channelName, rtcAccount, rtmAccount,
    rtcRole, tokenExpirationInSeconds, privilegeExpirationInSeconds
);
console.log("Chat user with RTC and RTM:", userTokenWithPrivilege);

const appTokenWithPrivilege = ChatTokenBuilder.buildAppTokenWithPrivilege(
    appId, appCertificate, channelName, rtcAccount, rtmAccount,
    rtcRole, tokenExpirationInSeconds, privilegeExpirationInSeconds
);
console.log("Chat app with RTC and RTM:", appTokenWithPrivilege);
