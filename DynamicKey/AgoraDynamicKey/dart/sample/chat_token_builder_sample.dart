import 'dart:io';

import 'package:agora_token_generator/agora_token_generator.dart';

/// Generates Chat user and application Token007 tokens.
void main() {
  final appId = Platform.environment['AGORA_APP_ID'] ?? '';
  final appCertificate = Platform.environment['AGORA_APP_CERTIFICATE'] ?? '';
  const userUuid = 'a7180cb0-1d4a-11ed-9210-89ff47c9da5e';
  const channelName = '7d72365eb983485397e3e3f9d460bdda';
  const rtcAccount = '2882341273';
  const rtmAccount = '2882341273';
  const rtcRole = RtcRole.publisher;
  const tokenExpirationInSeconds = 3600;
  const privilegeExpirationInSeconds = 3600;

  if (appId.isEmpty || appCertificate.isEmpty) {
    stderr.writeln(
      'Need to set environment variable AGORA_APP_ID and '
      'AGORA_APP_CERTIFICATE',
    );
    exitCode = 1;
    return;
  }

  _printToken(
    'Chat app token',
    ChatTokenBuilder.buildChatAppToken(
      appId: appId,
      appCertificate: appCertificate,
      expireSeconds: tokenExpirationInSeconds,
    ),
  );
  _printToken(
    'Chat user token',
    ChatTokenBuilder.buildChatUserToken(
      appId: appId,
      appCertificate: appCertificate,
      userUuid: userUuid,
      expireSeconds: tokenExpirationInSeconds,
    ),
  );

  _printToken(
    'Chat user with RTC and RTM',
    ChatTokenBuilder.buildChatUserTokenWithPrivilege(
      appId: appId,
      appCertificate: appCertificate,
      userUuid: userUuid,
      channelName: channelName,
      rtcAccount: rtcAccount,
      rtmAccount: rtmAccount,
      rtcRole: rtcRole,
      tokenExpireSeconds: tokenExpirationInSeconds,
      privilegeExpireSeconds: privilegeExpirationInSeconds,
    ),
  );

  _printToken(
    'Chat app with RTC and RTM',
    ChatTokenBuilder.buildChatAppTokenWithPrivilege(
      appId: appId,
      appCertificate: appCertificate,
      channelName: channelName,
      rtcAccount: rtcAccount,
      rtmAccount: rtmAccount,
      rtcRole: rtcRole,
      tokenExpireSeconds: tokenExpirationInSeconds,
      privilegeExpireSeconds: privilegeExpirationInSeconds,
    ),
  );
}

/// Prints a generated token and fails when generation returns an empty value.
void _printToken(String label, String token) {
  if (token.isEmpty) {
    throw StateError('$label generation failed');
  }
  stdout.writeln('$label: $token');
}
