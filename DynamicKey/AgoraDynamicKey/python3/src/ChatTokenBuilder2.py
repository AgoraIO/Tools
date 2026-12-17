# -*- coding: utf-8 -*-
__copyright__ = "Copyright (c) 2014-2017 Agora.io, Inc."


from .AccessToken2 import *
from .RtcTokenBuilder2 import Role_Publisher

class ChatTokenBuilder:
    @staticmethod
    def build_user_token(app_id, app_certificate, user_id, expire):
        """
        Build the Chat token for user.
        :param app_id: The App ID issued to you by Agora. Apply for a new App ID from Agora Dashboard if it is missing
            from your kit. See Get an App ID.
        :param app_certificate: Certificate of the application that you registered in the Agora Dashboard.
            See Get an App Certificate.
        :param user_id: The user's unique id used in chat service.
        :param expire: represented by the number of seconds elapsed since now. If, for example, you want to access the
            Agora Service within 10 minutes after the token is generated, set expire as 600(seconds). This
            value is the whole token expiration and the service privilege expiration. The whole token is
            invalid after this time.
        :return: The Chat User token.
        """
        token = AccessToken(app_id, app_certificate, expire=expire)

        chat_service = ServiceChat(user_id)
        chat_service.add_privilege(ServiceChat.kPrivilegeUser, expire)

        token.add_service(chat_service)
        return token.build()

    @staticmethod
    def build_app_token(app_id, app_certificate, expire):
        """
        Build the Chat token for app.
        :param app_id: The App ID issued to you by Agora. Apply for a new App ID from Agora Dashboard if it is missing
            from your kit. See Get an App ID.
        :param app_certificate: Certificate of the application that you registered in the Agora Dashboard.
            See Get an App Certificate.
        :param expire: represented by the number of seconds elapsed since now. If, for example, you want to access the
            Agora Service within 10 minutes after the token is generated, set expire as 600(seconds). This
            value is the whole token expiration and the service privilege expiration. The whole token is
            invalid after this time.
        :return: The Chat App token.
        """
        token = AccessToken(app_id, app_certificate, expire=expire)

        chat_service = ServiceChat()
        chat_service.add_privilege(ServiceChat.kPrivilegeApp, expire)

        token.add_service(chat_service)
        return token.build()

    @staticmethod
    def build_user_token_with_privilege(
            app_id, app_certificate, user_id, channel_name, rtc_account, rtm_account,
            rtc_role, token_expire, privilege_expire):
        """
        Builds a Chat user token with RTC and RTM privileges.
        :param app_id: The App ID issued to you by Agora. If you do not have an App ID, create one in Agora
            Dashboard.
        :param app_certificate: Certificate of the application that you registered in the Agora Dashboard.
        :param user_id: The unique ID of the user in the Chat service.
        :param channel_name: The unique channel name for the AgoraRTC session. The string length must be less
            than 64 bytes. Supported characters are:
            - The 26 lowercase English letters: a to z.
            - The 26 uppercase English letters: A to Z.
            - The 10 digits: 0 to 9.
            - The space character.
            - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]",
              "^", "_", "{", "}", "|", "~", ",".
        :param rtc_account: The RTC user's account, up to 255 bytes. Use the same account when joining the RTC
            channel.
        :param rtm_account: The RTM user's account, up to 64 bytes. Use the same account when logging in to
            Signaling (RTM).
        :param rtc_role: The role of the user in the RTC channel.
            - Role_Publisher: Recommended for voice and video calls and live broadcasts. Grants the privileges
              to join the channel and publish audio, video, and data streams.
            - Role_Subscriber: Use for audience members in a live broadcast with co-host authentication enabled.
              The token grants only the privilege to join the channel. Without co-host authentication,
              subscribers have the same privileges as publishers.
        :param token_expire: The number of seconds from token generation until the token expires. For example,
            set token_expire to 600 for 10 minutes. This value also sets the lifetime of the Chat user privilege
            and the RTM login privilege. The entire token becomes invalid after this time, even if an RTC
            privilege expires later.
        :param privilege_expire: The number of seconds from token generation until the RTC join and publish
            privileges granted to this role expire. For example, set privilege_expire to 600 for 10 minutes.
            This value must not exceed token_expire. If it does, the RTC privileges expire with the token.
        :return: The Chat user token with RTC and RTM privileges.
        """
        token = AccessToken(app_id, app_certificate, expire=token_expire)

        chat_service = ServiceChat(user_id)
        chat_service.add_privilege(ServiceChat.kPrivilegeUser, token_expire)

        token.add_service(chat_service)

        rtc_service = ServiceRtc(channel_name, rtc_account)
        rtc_service.add_privilege(ServiceRtc.kPrivilegeJoinChannel, privilege_expire)
        if rtc_role == Role_Publisher:
            rtc_service.add_privilege(ServiceRtc.kPrivilegePublishAudioStream, privilege_expire)
            rtc_service.add_privilege(ServiceRtc.kPrivilegePublishVideoStream, privilege_expire)
            rtc_service.add_privilege(ServiceRtc.kPrivilegePublishDataStream, privilege_expire)
        token.add_service(rtc_service)

        rtm_service = ServiceRtm(rtm_account)
        rtm_service.add_privilege(ServiceRtm.kPrivilegeLogin, token_expire)
        token.add_service(rtm_service)

        return token.build()

    @staticmethod
    def build_app_token_with_privilege(
            app_id, app_certificate, channel_name, rtc_account, rtm_account,
            rtc_role, token_expire, privilege_expire):
        """
        Builds a Chat app token with RTC and RTM privileges.
        :param app_id: The App ID issued to you by Agora. If you do not have an App ID, create one in Agora
            Dashboard.
        :param app_certificate: Certificate of the application that you registered in the Agora Dashboard.
        :param channel_name: The unique channel name for the AgoraRTC session. The string length must be less
            than 64 bytes. Supported characters are:
            - The 26 lowercase English letters: a to z.
            - The 26 uppercase English letters: A to Z.
            - The 10 digits: 0 to 9.
            - The space character.
            - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?", "@", "[", "]",
              "^", "_", "{", "}", "|", "~", ",".
        :param rtc_account: The RTC user's account, up to 255 bytes. Use the same account when joining the RTC
            channel.
        :param rtm_account: The RTM user's account, up to 64 bytes. Use the same account when logging in to
            Signaling (RTM).
        :param rtc_role: The role of the user in the RTC channel.
            - Role_Publisher: Recommended for voice and video calls and live broadcasts. Grants the privileges
              to join the channel and publish audio, video, and data streams.
            - Role_Subscriber: Use for audience members in a live broadcast with co-host authentication enabled.
              The token grants only the privilege to join the channel. Without co-host authentication,
              subscribers have the same privileges as publishers.
        :param token_expire: The number of seconds from token generation until the token expires. For example,
            set token_expire to 600 for 10 minutes. This value also sets the lifetime of the Chat app privilege
            and the RTM login privilege. The entire token becomes invalid after this time, even if an RTC
            privilege expires later.
        :param privilege_expire: The number of seconds from token generation until the RTC join and publish
            privileges granted to this role expire. For example, set privilege_expire to 600 for 10 minutes.
            This value must not exceed token_expire. If it does, the RTC privileges expire with the token.
        :return: The Chat app token with RTC and RTM privileges.
        """
        token = AccessToken(app_id, app_certificate, expire=token_expire)

        chat_service = ServiceChat()
        chat_service.add_privilege(ServiceChat.kPrivilegeApp, token_expire)

        token.add_service(chat_service)

        rtc_service = ServiceRtc(channel_name, rtc_account)
        rtc_service.add_privilege(ServiceRtc.kPrivilegeJoinChannel, privilege_expire)
        if rtc_role == Role_Publisher:
            rtc_service.add_privilege(ServiceRtc.kPrivilegePublishAudioStream, privilege_expire)
            rtc_service.add_privilege(ServiceRtc.kPrivilegePublishVideoStream, privilege_expire)
            rtc_service.add_privilege(ServiceRtc.kPrivilegePublishDataStream, privilege_expire)
        token.add_service(rtc_service)

        rtm_service = ServiceRtm(rtm_account)
        rtm_service.add_privilege(ServiceRtm.kPrivilegeLogin, token_expire)
        token.add_service(rtm_service)

        return token.build()
