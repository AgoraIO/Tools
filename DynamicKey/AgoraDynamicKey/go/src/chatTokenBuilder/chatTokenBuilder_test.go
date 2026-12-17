package chatTokenBuilder

import (
	"reflect"
	"testing"

	accesstoken "github.com/AgoraIO/Tools/DynamicKey/AgoraDynamicKey/go/src/accesstoken2"
	"github.com/AgoraIO/Tools/DynamicKey/AgoraDynamicKey/go/src/rtctokenbuilder2"
)

const (
	DataMockAppCertificate = "5CFd2fd1755d40ecb72977518be15d3b"
	DataMockAppId          = "970CA35de60c44645bbae8a215061b33"
	DataMockUserUuid       = "2882341273"
	DataMockExpire         = uint32(600)
)

// Test_BuildChatUserToken verifies Chat user token contents and privileges.
func Test_BuildChatUserToken(t *testing.T) {
	token, err := BuildChatUserToken(DataMockAppId, DataMockAppCertificate, DataMockUserUuid, DataMockExpire)
	accesstoken.AssertNil(t, err)

	accessToken := accesstoken.CreateAccessToken()
	accessToken.Parse(token)

	accesstoken.AssertEqual(t, DataMockAppId, accessToken.AppId)
	accesstoken.AssertEqual(t, DataMockExpire, accessToken.Expire)
	accesstoken.AssertEqual(t, DataMockUserUuid, accessToken.GetServices(accesstoken.ServiceTypeChat)[0].(*accesstoken.ServiceChat).UserId)
	accesstoken.AssertEqual(t, DataMockExpire, accessToken.GetServices(accesstoken.ServiceTypeChat)[0].(*accesstoken.ServiceChat).Privileges[accesstoken.PrivilegeChatUser])
}

// Test_BuildChatAppToken verifies Chat app token contents and privileges.
func Test_BuildChatAppToken(t *testing.T) {
	token, err := BuildChatAppToken(DataMockAppId, DataMockAppCertificate, DataMockExpire)
	accesstoken.AssertNil(t, err)

	accessToken := accesstoken.CreateAccessToken()
	accessToken.Parse(token)

	accesstoken.AssertEqual(t, DataMockAppId, accessToken.AppId)
	accesstoken.AssertEqual(t, DataMockExpire, accessToken.Expire)
	accesstoken.AssertEqual(t, DataMockExpire, accessToken.GetServices(accesstoken.ServiceTypeChat)[0].(*accesstoken.ServiceChat).Privileges[accesstoken.PrivilegeChatApp])
}

// TestChatTokenCombinations verifies the signed services, identities and exact privilege lifetimes.
func TestChatTokenCombinations(t *testing.T) {
	const rtcExpire = 120
	chat := accesstoken.NewServiceChat(DataMockUserUuid)
	chat.AddPrivilege(accesstoken.PrivilegeChatUser, DataMockExpire)
	app := accesstoken.NewServiceChat("")
	app.AddPrivilege(accesstoken.PrivilegeChatApp, DataMockExpire)
	rtm := accesstoken.NewServiceRtm("rtm-user")
	rtm.AddPrivilege(accesstoken.PrivilegeLogin, DataMockExpire)

	subscriber := accesstoken.NewServiceRtc("room", "rtc-user")
	subscriber.AddPrivilege(accesstoken.PrivilegeJoinChannel, rtcExpire)
	publisher := accesstoken.NewServiceRtc("room", "rtc-user")
	publisher.AddPrivilege(accesstoken.PrivilegeJoinChannel, rtcExpire)
	publisher.AddPrivilege(accesstoken.PrivilegePublishAudioStream, rtcExpire)
	publisher.AddPrivilege(accesstoken.PrivilegePublishVideoStream, rtcExpire)
	publisher.AddPrivilege(accesstoken.PrivilegePublishDataStream, rtcExpire)

	emptyRtc := accesstoken.NewServiceRtc("", "")
	emptyRtc.AddPrivilege(accesstoken.PrivilegeJoinChannel, rtcExpire)
	emptyRtm := accesstoken.NewServiceRtm("")
	emptyRtm.AddPrivilege(accesstoken.PrivilegeLogin, DataMockExpire)

	cases := []struct {
		name  string
		build func(string) (string, error)
		want  []accesstoken.IService
	}{
		{
			name: "Chat user retains RTC and RTM with empty identifiers",
			build: func(cert string) (string, error) {
				return BuildChatUserTokenWithPrivilege(DataMockAppId, cert, DataMockUserUuid,
					"", "", "", rtctokenbuilder2.RoleSubscriber, DataMockExpire, rtcExpire)
			},
			want: []accesstoken.IService{emptyRtc, emptyRtm, chat},
		},
		{
			name: "Chat user and RTC publisher and RTM login",
			build: func(cert string) (string, error) {
				return BuildChatUserTokenWithPrivilege(DataMockAppId, cert, DataMockUserUuid,
					"room", "rtc-user", "rtm-user", rtctokenbuilder2.RolePublisher, DataMockExpire, rtcExpire)
			},
			want: []accesstoken.IService{publisher, rtm, chat},
		},
		{
			name: "Chat user and RTC subscriber and RTM login",
			build: func(cert string) (string, error) {
				return BuildChatUserTokenWithPrivilege(DataMockAppId, cert, DataMockUserUuid,
					"room", "rtc-user", "rtm-user", rtctokenbuilder2.RoleSubscriber, DataMockExpire, rtcExpire)
			},
			want: []accesstoken.IService{subscriber, rtm, chat},
		},
		{
			name: "Chat app retains RTC and RTM with empty identifiers",
			build: func(cert string) (string, error) {
				return BuildChatAppTokenWithPrivilege(DataMockAppId, cert,
					"", "", "", rtctokenbuilder2.RoleSubscriber, DataMockExpire, rtcExpire)
			},
			want: []accesstoken.IService{emptyRtc, emptyRtm, app},
		},
		{
			name: "Chat app and RTC publisher and RTM login",
			build: func(cert string) (string, error) {
				return BuildChatAppTokenWithPrivilege(DataMockAppId, cert,
					"room", "rtc-user", "rtm-user", rtctokenbuilder2.RolePublisher, DataMockExpire, rtcExpire)
			},
			want: []accesstoken.IService{publisher, rtm, app},
		},
		{
			name: "Chat app and RTC subscriber and RTM login",
			build: func(cert string) (string, error) {
				return BuildChatAppTokenWithPrivilege(DataMockAppId, cert,
					"room", "rtc-user", "rtm-user", rtctokenbuilder2.RoleSubscriber, DataMockExpire, rtcExpire)
			},
			want: []accesstoken.IService{subscriber, rtm, app},
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if token, err := tc.build(""); err == nil || token != "" {
				t.Fatal("expected an error and no token for an empty certificate")
			}

			token, err := tc.build(DataMockAppCertificate)
			if err != nil {
				t.Fatal(err)
			}
			parsed := accesstoken.CreateAccessToken()
			if ok, err := parsed.Parse(token); err != nil || !ok {
				t.Fatalf("parse failed: %v", err)
			}
			if ok, err := parsed.VerifySignature(DataMockAppCertificate); err != nil || !ok {
				t.Fatalf("signature verification failed: %v", err)
			}
			if parsed.AppId != DataMockAppId || parsed.Expire != DataMockExpire {
				t.Fatal("unexpected app ID or token lifetime")
			}
			if !reflect.DeepEqual(parsed.Services, tc.want) {
				t.Fatalf("unexpected services or privileges: got %+v, want %+v", parsed.Services, tc.want)
			}
		})
	}
}
