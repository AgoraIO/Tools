import 'access_token.dart';
import 'rtc_token_builder.dart';

/// Builds Token007 tokens for Chat users and applications.
class ChatTokenBuilder {
  /// Builds a Chat user token.
  ///
  /// [appId] is the App ID issued by Agora; create one in Agora Dashboard if needed.
  /// [appCertificate] is the certificate of the application registered in Agora Dashboard.
  /// [userUuid] is the user's ID and must be unique.
  /// [expireSeconds] is the expiration time in seconds from now; use `600` for 10 minutes.
  /// This value is the whole token expiration and the service privilege expiration.
  /// The whole token is invalid after this time.
  ///
  /// Returns the generated Chat user token.
  static String buildChatUserToken({
    required String appId,
    required String appCertificate,
    required String userUuid,
    required int expireSeconds,
  }) {
    final token = AccessToken.create(
      appId,
      appCertificate,
      expire: expireSeconds,
    );
    token.addService(
      ServiceChat(userUuid)
        ..addPrivilege(ServiceChat.privilegeUser, expireSeconds),
    );
    return token.build();
  }

  /// Builds a Chat application token.
  ///
  /// [appId] is the App ID issued by Agora; create one in Agora Dashboard if needed.
  /// [appCertificate] is the certificate of the application registered in Agora Dashboard.
  /// [expireSeconds] is the expiration time in seconds from now; use `600` for 10 minutes.
  /// This value is the whole token expiration and the service privilege expiration.
  /// The whole token is invalid after this time.
  ///
  /// Returns the generated Chat application token.
  static String buildChatAppToken({
    required String appId,
    required String appCertificate,
    required int expireSeconds,
  }) {
    final token = AccessToken.create(
      appId,
      appCertificate,
      expire: expireSeconds,
    );
    token.addService(
      ServiceChat()..addPrivilege(ServiceChat.privilegeApp, expireSeconds),
    );
    return token.build();
  }

  /// Builds a Chat user token with RTC and RTM privileges.
  ///
  /// [appId] is the App ID issued to you by Agora. If you do not have an App ID, create one in Agora Dashboard.
  /// [appCertificate] is the certificate of the application that you registered in the Agora Dashboard.
  /// [userUuid] is the unique ID of the user in the Chat service.
  /// [channelName] is the unique channel name for the AgoraRTC session. The string length must be less than 64
  /// bytes. Supported characters are:
  /// - The 26 lowercase English letters: a to z.
  /// - The 26 uppercase English letters: A to Z.
  /// - The 10 digits: 0 to 9.
  /// - The space character.
  /// - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_",
  ///   "{", "}", "|", "~", ",".
  /// [rtcAccount] is the RTC user's account, up to 255 bytes. Use the same account when joining the RTC
  /// channel.
  /// [rtmAccount] is the RTM user's account, up to 64 bytes. Use the same account when logging in to Signaling
  /// (RTM).
  /// [rtcRole] is the role of the user in the RTC channel.
  /// - [RtcRole.publisher]: Recommended for voice and video calls and live broadcasts. Grants the privileges to
  ///   join the channel and publish audio, video, and data streams.
  /// - [RtcRole.subscriber]: Use for audience members in a live broadcast with co-host authentication enabled.
  ///   The token grants only the privilege to join the channel. Without co-host authentication, subscribers
  ///   have the same privileges as publishers.
  /// [tokenExpireSeconds] is the number of seconds from token generation until the token expires. For example,
  /// set tokenExpireSeconds to 600 for 10 minutes. This value also sets the lifetime of the Chat user privilege
  /// and the RTM login privilege. The entire token becomes invalid after this time, even if an RTC privilege
  /// expires later.
  /// [privilegeExpireSeconds] is the number of seconds from token generation until the RTC join and publish
  /// privileges granted to this role expire. For example, set privilegeExpireSeconds to 600 for 10 minutes.
  /// This value must not exceed tokenExpireSeconds. If it does, the RTC privileges expire with the token.
  ///
  /// Returns the Chat user token with RTC and RTM privileges.
  static String buildChatUserTokenWithPrivilege({
    required String appId,
    required String appCertificate,
    required String userUuid,
    required String channelName,
    required String rtcAccount,
    required String rtmAccount,
    required RtcRole rtcRole,
    required int tokenExpireSeconds,
    required int privilegeExpireSeconds,
  }) {
    final token = AccessToken.create(
      appId,
      appCertificate,
      expire: tokenExpireSeconds,
    );
    token.addService(
      ServiceChat(userUuid)
        ..addPrivilege(ServiceChat.privilegeUser, tokenExpireSeconds),
    );

    final serviceRtc = ServiceRtc(channelName, rtcAccount)
      ..addPrivilege(
        ServiceRtc.privilegeJoinChannel,
        privilegeExpireSeconds,
      );
    if (rtcRole == RtcRole.publisher) {
      serviceRtc
        ..addPrivilege(
          ServiceRtc.privilegePublishAudioStream,
          privilegeExpireSeconds,
        )
        ..addPrivilege(
          ServiceRtc.privilegePublishVideoStream,
          privilegeExpireSeconds,
        )
        ..addPrivilege(
          ServiceRtc.privilegePublishDataStream,
          privilegeExpireSeconds,
        );
    }
    token.addService(serviceRtc);

    final serviceRtm = ServiceRtm(rtmAccount)
      ..addPrivilege(ServiceRtm.privilegeLogin, tokenExpireSeconds);
    token.addService(serviceRtm);

    return token.build();
  }

  /// Builds a Chat app token with RTC and RTM privileges.
  ///
  /// [appId] is the App ID issued to you by Agora. If you do not have an App ID, create one in Agora Dashboard.
  /// [appCertificate] is the certificate of the application that you registered in the Agora Dashboard.
  /// [channelName] is the unique channel name for the AgoraRTC session. The string length must be less than 64
  /// bytes. Supported characters are:
  /// - The 26 lowercase English letters: a to z.
  /// - The 26 uppercase English letters: A to Z.
  /// - The 10 digits: 0 to 9.
  /// - The space character.
  /// - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_",
  ///   "{", "}", "|", "~", ",".
  /// [rtcAccount] is the RTC user's account, up to 255 bytes. Use the same account when joining the RTC
  /// channel.
  /// [rtmAccount] is the RTM user's account, up to 64 bytes. Use the same account when logging in to Signaling
  /// (RTM).
  /// [rtcRole] is the role of the user in the RTC channel.
  /// - [RtcRole.publisher]: Recommended for voice and video calls and live broadcasts. Grants the privileges to
  ///   join the channel and publish audio, video, and data streams.
  /// - [RtcRole.subscriber]: Use for audience members in a live broadcast with co-host authentication enabled.
  ///   The token grants only the privilege to join the channel. Without co-host authentication, subscribers
  ///   have the same privileges as publishers.
  /// [tokenExpireSeconds] is the number of seconds from token generation until the token expires. For example,
  /// set tokenExpireSeconds to 600 for 10 minutes. This value also sets the lifetime of the Chat app privilege
  /// and the RTM login privilege. The entire token becomes invalid after this time, even if an RTC privilege
  /// expires later.
  /// [privilegeExpireSeconds] is the number of seconds from token generation until the RTC join and publish
  /// privileges granted to this role expire. For example, set privilegeExpireSeconds to 600 for 10 minutes.
  /// This value must not exceed tokenExpireSeconds. If it does, the RTC privileges expire with the token.
  ///
  /// Returns the Chat app token with RTC and RTM privileges.
  static String buildChatAppTokenWithPrivilege({
    required String appId,
    required String appCertificate,
    required String channelName,
    required String rtcAccount,
    required String rtmAccount,
    required RtcRole rtcRole,
    required int tokenExpireSeconds,
    required int privilegeExpireSeconds,
  }) {
    final token = AccessToken.create(
      appId,
      appCertificate,
      expire: tokenExpireSeconds,
    );
    token.addService(
      ServiceChat()..addPrivilege(ServiceChat.privilegeApp, tokenExpireSeconds),
    );

    final serviceRtc = ServiceRtc(channelName, rtcAccount)
      ..addPrivilege(
        ServiceRtc.privilegeJoinChannel,
        privilegeExpireSeconds,
      );
    if (rtcRole == RtcRole.publisher) {
      serviceRtc
        ..addPrivilege(
          ServiceRtc.privilegePublishAudioStream,
          privilegeExpireSeconds,
        )
        ..addPrivilege(
          ServiceRtc.privilegePublishVideoStream,
          privilegeExpireSeconds,
        )
        ..addPrivilege(
          ServiceRtc.privilegePublishDataStream,
          privilegeExpireSeconds,
        );
    }
    token.addService(serviceRtc);

    final serviceRtm = ServiceRtm(rtmAccount)
      ..addPrivilege(ServiceRtm.privilegeLogin, tokenExpireSeconds);
    token.addService(serviceRtm);

    return token.build();
  }
}
