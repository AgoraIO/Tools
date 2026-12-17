package main

import (
	"fmt"
	"os"

	"github.com/AgoraIO/Tools/DynamicKey/AgoraDynamicKey/go/src/chatTokenBuilder"
	"github.com/AgoraIO/Tools/DynamicKey/AgoraDynamicKey/go/src/rtctokenbuilder2"
)

func main() {
	// Need to set environment variable AGORA_APP_ID
	appId := os.Getenv("AGORA_APP_ID")
	// Need to set environment variable AGORA_APP_CERTIFICATE
	appCertificate := os.Getenv("AGORA_APP_CERTIFICATE")

	userUuid := "a7180cb0-1d4a-11ed-9210-89ff47c9da5e"
	channelName := "7d72365eb983485397e3e3f9d460bdda"
	rtcAccount := "2882341273"
	rtmAccount := "2882341273"
	const rtcRole = rtctokenbuilder2.RolePublisher
	tokenExpirationInSeconds := uint32(3600)
	privilegeExpirationInSeconds := uint32(3600)

	fmt.Println("App Id:", appId)
	fmt.Println("App Certificate:", appCertificate)
	if appId == "" || appCertificate == "" {
		fmt.Println("Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE")
		return
	}

	result, err := chatTokenBuilder.BuildChatAppToken(appId, appCertificate, tokenExpirationInSeconds)
	if err != nil {
		fmt.Println(err)
	} else {
		fmt.Printf("ChatAppToken: %s\n", result)
	}

	result, err = chatTokenBuilder.BuildChatAppTokenWithPrivilege(
		appId, appCertificate, channelName, rtcAccount, rtmAccount, rtcRole, tokenExpirationInSeconds, privilegeExpirationInSeconds)
	if err != nil {
		fmt.Println(err)
	} else {
		fmt.Printf("Chat app with RTC and RTM: %s\n", result)
	}

	result, err = chatTokenBuilder.BuildChatUserToken(appId, appCertificate, userUuid, tokenExpirationInSeconds)
	if err != nil {
		fmt.Println(err)
	} else {
		fmt.Printf("ChatUserToken: %s\n", result)
	}

	result, err = chatTokenBuilder.BuildChatUserTokenWithPrivilege(
		appId, appCertificate, userUuid, channelName, rtcAccount, rtmAccount, rtcRole, tokenExpirationInSeconds, privilegeExpirationInSeconds)
	if err != nil {
		fmt.Println(err)
	} else {
		fmt.Printf("Chat user with RTC and RTM: %s\n", result)
	}
}
