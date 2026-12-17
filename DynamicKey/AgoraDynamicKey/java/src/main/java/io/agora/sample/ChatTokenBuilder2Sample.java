package io.agora.sample;

import io.agora.media.RtcTokenBuilder2;
import io.agora.chat.ChatTokenBuilder2;

public class ChatTokenBuilder2Sample {
    // Need to set environment variable AGORA_APP_ID
    private static String appId = System.getenv("AGORA_APP_ID");
    // Need to set environment variable AGORA_APP_CERTIFICATE
    private static String appCertificate = System.getenv("AGORA_APP_CERTIFICATE");

    private static String userId = "2882341273";
    private static String channelName = "7d72365eb983485397e3e3f9d460bdda";
    private static String rtcAccount = "2882341273";
    private static String rtmAccount = "2882341273";
    private static RtcTokenBuilder2.Role rtcRole = RtcTokenBuilder2.Role.ROLE_PUBLISHER;
    private static int tokenExpirationInSeconds = 3600;
    private static int privilegeExpirationInSeconds = 3600;

    public static void main(String[] args) throws Exception {
        System.out.printf("App Id: %s\n", appId);
        System.out.printf("App Certificate: %s\n", appCertificate);
        if (appId == null || appId.isEmpty() || appCertificate == null || appCertificate.isEmpty()) {
            System.out.printf("Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE\n");
            return;
        }

        ChatTokenBuilder2 tokenBuilder = new ChatTokenBuilder2();

        String userToken = tokenBuilder.buildUserToken(appId, appCertificate, userId, tokenExpirationInSeconds);
        System.out.printf("Chat user token: %s\n", userToken);

        String appToken = tokenBuilder.buildAppToken(appId, appCertificate, tokenExpirationInSeconds);
        System.out.printf("Chat app token: %s\n", appToken);

        String userTokenWithPrivilege = tokenBuilder.buildUserTokenWithPrivilege(
                appId, appCertificate, userId, channelName, rtcAccount, rtmAccount,
                rtcRole, tokenExpirationInSeconds, privilegeExpirationInSeconds);
        System.out.printf("Chat user with RTC and RTM: %s\n", userTokenWithPrivilege);

        String appTokenWithPrivilege = tokenBuilder.buildAppTokenWithPrivilege(
                appId, appCertificate, channelName, rtcAccount, rtmAccount,
                rtcRole, tokenExpirationInSeconds, privilegeExpirationInSeconds);
        System.out.printf("Chat app with RTC and RTM: %s\n", appTokenWithPrivilege);
    }
}
