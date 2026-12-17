package io.agora.sample

import io.agora.media.RtcTokenBuilder2
import io.agora.media.ChatTokenBuilder2

/** Demonstrates Chat Token007 generation. */
object ChatTokenBuilder2Sample {
    /** Generates and prints Chat user and application sample tokens. */
    @JvmStatic
    fun main(args: Array<String>) {
        val appId = System.getenv("AGORA_APP_ID")
        val appCertificate = System.getenv("AGORA_APP_CERTIFICATE")
        if (appId.isNullOrEmpty() || appCertificate.isNullOrEmpty()) {
            println("Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE")
            return
        }

        val builder = ChatTokenBuilder2()
        println("Chat user token: ${builder.buildUserToken(appId, appCertificate, USER_ID, TOKEN_EXPIRATION_IN_SECONDS)}")
        println("Chat app token: ${builder.buildAppToken(appId, appCertificate, TOKEN_EXPIRATION_IN_SECONDS)}")

        val userToken = builder.buildUserTokenWithPrivilege(
            appId, appCertificate, USER_ID, CHANNEL_NAME, RTC_ACCOUNT, RTM_ACCOUNT,
            RTC_ROLE, TOKEN_EXPIRATION_IN_SECONDS, PRIVILEGE_EXPIRATION_IN_SECONDS
        )
        println("Chat user with RTC and RTM: $userToken")

        val appToken = builder.buildAppTokenWithPrivilege(
            appId, appCertificate, CHANNEL_NAME, RTC_ACCOUNT, RTM_ACCOUNT,
            RTC_ROLE, TOKEN_EXPIRATION_IN_SECONDS, PRIVILEGE_EXPIRATION_IN_SECONDS
        )
        println("Chat app with RTC and RTM: $appToken")
    }

    private const val USER_ID = "2882341273"
    private const val CHANNEL_NAME = "7d72365eb983485397e3e3f9d460bdda"
    private const val RTC_ACCOUNT = "2882341273"
    private const val RTM_ACCOUNT = "2882341273"
    private val RTC_ROLE = RtcTokenBuilder2.Role.ROLE_PUBLISHER
    private const val TOKEN_EXPIRATION_IN_SECONDS = 3600
    private const val PRIVILEGE_EXPIRATION_IN_SECONDS = 3600
}
