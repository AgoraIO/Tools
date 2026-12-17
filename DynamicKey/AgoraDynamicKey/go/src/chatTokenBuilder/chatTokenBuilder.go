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
//
// @param appID: The App ID issued to you by Agora. If you do not have an App ID, create one in Agora Dashboard.
// @param appCertificate: Certificate of the application that you registered in the Agora Dashboard.
// @param userUuid: The unique ID of the user in the Chat service.
// @param channelName: The unique channel name for the AgoraRTC session. The string length must be less than 64
// bytes. Supported characters are:
//   - The 26 lowercase English letters: a to z.
//   - The 26 uppercase English letters: A to Z.
//   - The 10 digits: 0 to 9.
//   - The space character.
//   - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_",
//     "{", "}", "|", "~", ",".
//
// @param rtcAccount: The RTC user's account, up to 255 bytes. Use the same account when joining the RTC
// channel.
// @param rtmAccount: The RTM user's account, up to 64 bytes. Use the same account when logging in to Signaling
// (RTM).
// @param rtcRole: The role of the user in the RTC channel.
//   - RolePublisher: Recommended for voice and video calls and live broadcasts. Grants the privileges to join the
//     channel and publish audio, video, and data streams.
//   - RoleSubscriber: Use for audience members in a live broadcast with co-host authentication enabled. The token
//     grants only the privilege to join the channel. Without co-host authentication, subscribers have the same
//     privileges as publishers.
//
// @param tokenExpire: The number of seconds from token generation until the token expires. For example, set
// tokenExpire to 600 for 10 minutes. This value also sets the lifetime of the Chat user privilege and the RTM
// login privilege. The entire token becomes invalid after this time, even if an RTC privilege expires later.
// @param privilegeExpire: The number of seconds from token generation until the RTC join and publish privileges
// granted to this role expire. For example, set privilegeExpire to 600 for 10 minutes. This value must not
// exceed tokenExpire. If it does, the RTC privileges expire with the token.
//
// @return The Chat user token with RTC and RTM privileges.
func BuildChatUserTokenWithPrivilege(appID string, appCertificate string, userUuid string, channelName string,
	rtcAccount string, rtmAccount string, rtcRole rtctokenbuilder2.Role,
	tokenExpire uint32, privilegeExpire uint32) (string, error) {
	accessToken2 := accesstoken2.NewAccessToken(appID, appCertificate, tokenExpire)

	serviceChat := accesstoken2.NewServiceChat(userUuid)
	serviceChat.AddPrivilege(accesstoken2.PrivilegeChatUser, tokenExpire)
	accessToken2.AddService(serviceChat)

	serviceRtc := accesstoken2.NewServiceRtc(channelName, rtcAccount)
	serviceRtc.AddPrivilege(accesstoken2.PrivilegeJoinChannel, privilegeExpire)
	if rtcRole == rtctokenbuilder2.RolePublisher {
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
//
// @param appID: The App ID issued to you by Agora. If you do not have an App ID, create one in Agora Dashboard.
// @param appCertificate: Certificate of the application that you registered in the Agora Dashboard.
// @param channelName: The unique channel name for the AgoraRTC session. The string length must be less than 64
// bytes. Supported characters are:
//   - The 26 lowercase English letters: a to z.
//   - The 26 uppercase English letters: A to Z.
//   - The 10 digits: 0 to 9.
//   - The space character.
//   - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]", "^", "_",
//     "{", "}", "|", "~", ",".
//
// @param rtcAccount: The RTC user's account, up to 255 bytes. Use the same account when joining the RTC
// channel.
// @param rtmAccount: The RTM user's account, up to 64 bytes. Use the same account when logging in to Signaling
// (RTM).
// @param rtcRole: The role of the user in the RTC channel.
//   - RolePublisher: Recommended for voice and video calls and live broadcasts. Grants the privileges to join the
//     channel and publish audio, video, and data streams.
//   - RoleSubscriber: Use for audience members in a live broadcast with co-host authentication enabled. The token
//     grants only the privilege to join the channel. Without co-host authentication, subscribers have the same
//     privileges as publishers.
//
// @param tokenExpire: The number of seconds from token generation until the token expires. For example, set
// tokenExpire to 600 for 10 minutes. This value also sets the lifetime of the Chat app privilege and the RTM
// login privilege. The entire token becomes invalid after this time, even if an RTC privilege expires later.
// @param privilegeExpire: The number of seconds from token generation until the RTC join and publish privileges
// granted to this role expire. For example, set privilegeExpire to 600 for 10 minutes. This value must not
// exceed tokenExpire. If it does, the RTC privileges expire with the token.
//
// @return The Chat app token with RTC and RTM privileges.
func BuildChatAppTokenWithPrivilege(appID string, appCertificate string, channelName string,
	rtcAccount string, rtmAccount string, rtcRole rtctokenbuilder2.Role,
	tokenExpire uint32, privilegeExpire uint32) (string, error) {
	accessToken2 := accesstoken2.NewAccessToken(appID, appCertificate, tokenExpire)

	serviceChat := accesstoken2.NewServiceChat("")
	serviceChat.AddPrivilege(accesstoken2.PrivilegeChatApp, tokenExpire)
	accessToken2.AddService(serviceChat)

	serviceRtc := accesstoken2.NewServiceRtc(channelName, rtcAccount)
	serviceRtc.AddPrivilege(accesstoken2.PrivilegeJoinChannel, privilegeExpire)
	if rtcRole == rtctokenbuilder2.RolePublisher {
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
