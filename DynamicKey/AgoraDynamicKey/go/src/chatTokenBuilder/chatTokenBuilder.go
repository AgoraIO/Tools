package chatTokenBuilder

import (
	accesstoken2 "github.com/AgoraIO/Tools/DynamicKey/AgoraDynamicKey/go/src/accesstoken2"
	"github.com/AgoraIO/Tools/DynamicKey/AgoraDynamicKey/go/src/rtctokenbuilder2"
)

// BuildChatUserToken method
// @param appID: The App ID issued to you by Agora. Apply for a new App ID from
// Agora Dashboard if it is missing from your kit. See Get an App ID.
// @param appCertificate: Certificate of the application that you registered in
// the Agora Dashboard. See Get an App Certificate.
// @param userUuid: The user's id, must be unique.
// @param expire: represented by the number of seconds elapsed since now. If, for example, you want to access
// the Agora Service within 10 minutes after the token is generated, set expire as 600(seconds). This value is
// the whole token expiration and the service privilege expiration. The whole token is invalid after this
// time.
//
// @return The Chat User token.
func BuildChatUserToken(appID string, appCertificate string, userUuid string, expire uint32) (string, error) {
	accessToken2 := accesstoken2.NewAccessToken(appID, appCertificate, expire)

	serviceChat := accesstoken2.NewServiceChat(userUuid)
	serviceChat.AddPrivilege(accesstoken2.PrivilegeChatUser, expire)
	accessToken2.AddService(serviceChat)

	token, err := accessToken2.Build()
	return token, err
}

// BuildChatUserTokenWithPrivilege builds a single user token for Chat, RTC, and RTM.
// Empty channel or account values do not omit either service.
//
// @param appID: The App ID issued to you by Agora. Apply for a new App ID from
// Agora Dashboard if it is missing from your kit. See Get an App ID.
// @param appCertificate: Certificate of the application that you registered in
// the Agora Dashboard. See Get an App Certificate.
// @param userUuid: The unique ID of the Chat user.
// @param channelName: The name of the RTC channel to join.
// @param rtcAccount: The account used to join the RTC channel, up to 255 bytes.
// @param rtmAccount: The account used to log in to Signaling (RTM), up to 64 bytes.
// @param role: RolePublisher grants permission to join the channel and publish audio, video,
// and data streams. RoleSubscriber grants permission to join the channel only.
// @param tokenExpire: The lifetime of the token, Chat user privilege, and RTM login privilege
// in seconds from now. For example, set tokenExpire to 600 for a lifetime of 10 minutes.
// @param privilegeExpire: The lifetime of the RTC privileges in seconds from now.
// RTC access ends when the token expires, even if the RTC privileges expire later.
//
// @return The Chat, RTC, and RTM user token, or an empty string and an error if generation fails.
func BuildChatUserTokenWithPrivilege(appID string, appCertificate string, userUuid string, channelName string,
	rtcAccount string, rtmAccount string, role rtctokenbuilder2.Role,
	tokenExpire uint32, privilegeExpire uint32) (string, error) {
	accessToken2 := accesstoken2.NewAccessToken(appID, appCertificate, tokenExpire)

	serviceChat := accesstoken2.NewServiceChat(userUuid)
	serviceChat.AddPrivilege(accesstoken2.PrivilegeChatUser, tokenExpire)
	accessToken2.AddService(serviceChat)

	serviceRtc := accesstoken2.NewServiceRtc(channelName, rtcAccount)
	serviceRtc.AddPrivilege(accesstoken2.PrivilegeJoinChannel, privilegeExpire)
	if role == rtctokenbuilder2.RolePublisher {
		serviceRtc.AddPrivilege(accesstoken2.PrivilegePublishAudioStream, privilegeExpire)
		serviceRtc.AddPrivilege(accesstoken2.PrivilegePublishVideoStream, privilegeExpire)
		serviceRtc.AddPrivilege(accesstoken2.PrivilegePublishDataStream, privilegeExpire)
	}
	accessToken2.AddService(serviceRtc)

	serviceRtm := accesstoken2.NewServiceRtm(rtmAccount)
	serviceRtm.AddPrivilege(accesstoken2.PrivilegeLogin, tokenExpire)
	accessToken2.AddService(serviceRtm)

	return accessToken2.Build()
}

// BuildChatAppToken method
// @param appID: The App ID issued to you by Agora. Apply for a new App ID from
// Agora Dashboard if it is missing from your kit. See Get an App ID.
// @param appCertificate: Certificate of the application that you registered in
// the Agora Dashboard. See Get an App Certificate.
// @param expire: represented by the number of seconds elapsed since now. If, for example, you want to access
// the Agora Service within 10 minutes after the token is generated, set expire as 600(seconds). This value is
// the whole token expiration and the service privilege expiration. The whole token is invalid after this
// time.
//
// @return The Chat App token.
func BuildChatAppToken(appID string, appCertificate string, expire uint32) (string, error) {
	accessToken2 := accesstoken2.NewAccessToken(appID, appCertificate, expire)

	serviceChat := accesstoken2.NewServiceChat("")
	serviceChat.AddPrivilege(accesstoken2.PrivilegeChatApp, expire)
	accessToken2.AddService(serviceChat)

	return accessToken2.Build()
}

// BuildChatAppTokenWithPrivilege builds a single token for Chat app access, RTC, and RTM.
// Empty channel or account values do not omit either service.
// Keep this token on a trusted server. Do not distribute it to clients.
//
// @param appID: The App ID issued to you by Agora. Apply for a new App ID from
// Agora Dashboard if it is missing from your kit. See Get an App ID.
// @param appCertificate: Certificate of the application that you registered in
// the Agora Dashboard. See Get an App Certificate.
// @param channelName: The name of the RTC channel to join.
// @param rtcAccount: The account used to join the RTC channel, up to 255 bytes.
// @param rtmAccount: The account used to log in to Signaling (RTM), up to 64 bytes.
// @param role: RolePublisher grants permission to join the channel and publish audio, video,
// and data streams. RoleSubscriber grants permission to join the channel only.
// @param tokenExpire: The lifetime of the token, Chat app privilege, and RTM login privilege
// in seconds from now. For example, set tokenExpire to 600 for a lifetime of 10 minutes.
// @param privilegeExpire: The lifetime of the RTC privileges in seconds from now.
// RTC access ends when the token expires, even if the RTC privileges expire later.
//
// @return The combined Chat app, RTC, and RTM token, or an empty string and an error if generation fails.
func BuildChatAppTokenWithPrivilege(appID string, appCertificate string, channelName string,
	rtcAccount string, rtmAccount string, role rtctokenbuilder2.Role,
	tokenExpire uint32, privilegeExpire uint32) (string, error) {
	accessToken2 := accesstoken2.NewAccessToken(appID, appCertificate, tokenExpire)

	serviceChat := accesstoken2.NewServiceChat("")
	serviceChat.AddPrivilege(accesstoken2.PrivilegeChatApp, tokenExpire)
	accessToken2.AddService(serviceChat)

	serviceRtc := accesstoken2.NewServiceRtc(channelName, rtcAccount)
	serviceRtc.AddPrivilege(accesstoken2.PrivilegeJoinChannel, privilegeExpire)
	if role == rtctokenbuilder2.RolePublisher {
		serviceRtc.AddPrivilege(accesstoken2.PrivilegePublishAudioStream, privilegeExpire)
		serviceRtc.AddPrivilege(accesstoken2.PrivilegePublishVideoStream, privilegeExpire)
		serviceRtc.AddPrivilege(accesstoken2.PrivilegePublishDataStream, privilegeExpire)
	}
	accessToken2.AddService(serviceRtc)

	serviceRtm := accesstoken2.NewServiceRtm(rtmAccount)
	serviceRtm.AddPrivilege(accesstoken2.PrivilegeLogin, tokenExpire)
	accessToken2.AddService(serviceRtm)

	return accessToken2.Build()
}
