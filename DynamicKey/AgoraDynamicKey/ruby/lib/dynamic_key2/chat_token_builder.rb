module AgoraDynamicKey2
  class ChatTokenBuilder
    # Build the Chat user token.
    #
    # @param app_id:          The App ID issued to you by Agora. Apply for a new App ID from
    #                         Agora Dashboard if it is missing from your kit. See Get an App ID.
    # @param app_certificate: Certificate of the application that you registered in
    #                         the Agora Dashboard. See Get an App Certificate.
    # @param user_id:         The user's account, max length is 64 Bytes.
    # @param expire:          represented by the number of seconds elapsed since now. If, for example, you want to access the
    #                         Agora Service within 10 minutes after the token is generated, set expire as
    #                         600(seconds). This value is the whole token expiration and the service privilege
    #                         expiration. The whole token is invalid after this time.
    # @return The Chat User token.
    def self.build_user_token(app_id, app_certificate, user_id, expire)
      access_token = AgoraDynamicKey2::AccessToken.new(app_id, app_certificate, expire)

      service_chat = AgoraDynamicKey2::ServiceChat.new(user_id)
      service_chat.add_privilege(AgoraDynamicKey2::ServiceChat::PRIVILEGE_USER, expire)
      access_token.add_service(service_chat)

      access_token.build
    end

    # Build the Chat App token.
    #
    # @param app_id:          The App ID issued to you by Agora. Apply for a new App ID from
    #                         Agora Dashboard if it is missing from your kit. See Get an App ID.
    # @param app_certificate: Certificate of the application that you registered in
    #                         the Agora Dashboard. See Get an App Certificate.
    # @param expire:          represented by the number of seconds elapsed since now. If, for example, you want to access the
    #                         Agora Service within 10 minutes after the token is generated, set expire as
    #                         600(seconds). This value is the whole token expiration and the service privilege
    #                         expiration. The whole token is invalid after this time.
    # @return The Chat App token.
    def self.build_app_token(app_id, app_certificate, expire)
      access_token = AgoraDynamicKey2::AccessToken.new(app_id, app_certificate, expire)

      service_chat = AgoraDynamicKey2::ServiceChat.new
      service_chat.add_privilege(AgoraDynamicKey2::ServiceChat::PRIVILEGE_APP, expire)
      access_token.add_service(service_chat)

      access_token.build
    end

    # Builds a Chat user token with RTC and RTM privileges.
    #
    # @param app_id:          The App ID issued to you by Agora. If you do not have an App ID, create one in
    #                         Agora Dashboard.
    # @param app_certificate: Certificate of the application that you registered in the Agora Dashboard.
    # @param user_id:         The unique ID of the user in the Chat service.
    # @param channel_name:    The unique channel name for the AgoraRTC session. The string length must be less
    #                         than 64 bytes. Supported characters are:
    #                         - The 26 lowercase English letters: a to z.
    #                         - The 26 uppercase English letters: A to Z.
    #                         - The 10 digits: 0 to 9.
    #                         - The space character.
    #                         - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?",
    #                           "@", "[", "]", "^", "_", "{", "}", "|", "~", ",".
    # @param rtc_account:     The RTC user's account, up to 255 bytes. Use the same account when joining the RTC
    #                         channel.
    # @param rtm_account:     The RTM user's account, up to 64 bytes. Use the same account when logging in to
    #                         Signaling (RTM).
    # @param rtc_role:        The role of the user in the RTC channel.
    #                         - RtcTokenBuilder::ROLE_PUBLISHER: Recommended for voice and video calls and live
    #                           broadcasts. Grants the privileges to join the channel and publish audio, video,
    #                           and data streams.
    #                         - RtcTokenBuilder::ROLE_SUBSCRIBER: Use for audience members in a live broadcast
    #                           with co-host authentication enabled. The token grants only the privilege to join
    #                           the channel. Without co-host authentication, subscribers have the same
    #                           privileges as publishers.
    # @param token_expire:    The number of seconds from token generation until the token expires. For example,
    #                         set token_expire to 600 for 10 minutes. This value also sets the lifetime of the
    #                         Chat user privilege and the RTM login privilege. The entire token becomes invalid
    #                         after this time, even if an RTC privilege expires later.
    # @param privilege_expire: The number of seconds from token generation until the RTC join and publish
    #                          privileges granted to this role expire. For example, set privilege_expire to 600
    #                          for 10 minutes. This value must not exceed token_expire. If it does, the RTC
    #                          privileges expire with the token.
    #
    # @return The Chat user token with RTC and RTM privileges.
    def self.build_user_token_with_privilege(
        app_id, app_certificate, user_id, channel_name, rtc_account, rtm_account,
        rtc_role, token_expire, privilege_expire)
      access_token = AgoraDynamicKey2::AccessToken.new(app_id, app_certificate, token_expire)

      service_chat = AgoraDynamicKey2::ServiceChat.new(user_id)
      service_chat.add_privilege(AgoraDynamicKey2::ServiceChat::PRIVILEGE_USER, token_expire)
      access_token.add_service(service_chat)

      service_rtc = AgoraDynamicKey2::ServiceRtc.new(channel_name, rtc_account)

      service_rtc.add_privilege(AgoraDynamicKey2::ServiceRtc::PRIVILEGE_JOIN_CHANNEL, privilege_expire)
      if rtc_role == AgoraDynamicKey2::RtcTokenBuilder::ROLE_PUBLISHER
        service_rtc.add_privilege(AgoraDynamicKey2::ServiceRtc::PRIVILEGE_PUBLISH_AUDIO_STREAM, privilege_expire)
        service_rtc.add_privilege(AgoraDynamicKey2::ServiceRtc::PRIVILEGE_PUBLISH_VIDEO_STREAM, privilege_expire)
        service_rtc.add_privilege(AgoraDynamicKey2::ServiceRtc::PRIVILEGE_PUBLISH_DATA_STREAM, privilege_expire)
      end
      access_token.add_service(service_rtc)

      service_rtm = AgoraDynamicKey2::ServiceRtm.new(rtm_account)
      service_rtm.add_privilege(AgoraDynamicKey2::ServiceRtm::PRIVILEGE_JOIN_LOGIN, token_expire)
      access_token.add_service(service_rtm)

      access_token.build
    end

    # Builds a Chat app token with RTC and RTM privileges.
    #
    # @param app_id:          The App ID issued to you by Agora. If you do not have an App ID, create one in
    #                         Agora Dashboard.
    # @param app_certificate: Certificate of the application that you registered in the Agora Dashboard.
    # @param channel_name:    The unique channel name for the AgoraRTC session. The string length must be less
    #                         than 64 bytes. Supported characters are:
    #                         - The 26 lowercase English letters: a to z.
    #                         - The 26 uppercase English letters: A to Z.
    #                         - The 10 digits: 0 to 9.
    #                         - The space character.
    #                         - "!", "#", "$", "%", "&", "(", ")", "+", "-", ":", ";", "<", "=", ".", ">", "?",
    #                           "@", "[", "]", "^", "_", "{", "}", "|", "~", ",".
    # @param rtc_account:     The RTC user's account, up to 255 bytes. Use the same account when joining the RTC
    #                         channel.
    # @param rtm_account:     The RTM user's account, up to 64 bytes. Use the same account when logging in to
    #                         Signaling (RTM).
    # @param rtc_role:        The role of the user in the RTC channel.
    #                         - RtcTokenBuilder::ROLE_PUBLISHER: Recommended for voice and video calls and live
    #                           broadcasts. Grants the privileges to join the channel and publish audio, video,
    #                           and data streams.
    #                         - RtcTokenBuilder::ROLE_SUBSCRIBER: Use for audience members in a live broadcast
    #                           with co-host authentication enabled. The token grants only the privilege to join
    #                           the channel. Without co-host authentication, subscribers have the same
    #                           privileges as publishers.
    # @param token_expire:    The number of seconds from token generation until the token expires. For example,
    #                         set token_expire to 600 for 10 minutes. This value also sets the lifetime of the
    #                         Chat app privilege and the RTM login privilege. The entire token becomes invalid
    #                         after this time, even if an RTC privilege expires later.
    # @param privilege_expire: The number of seconds from token generation until the RTC join and publish
    #                          privileges granted to this role expire. For example, set privilege_expire to 600
    #                          for 10 minutes. This value must not exceed token_expire. If it does, the RTC
    #                          privileges expire with the token.
    #
    # @return The Chat app token with RTC and RTM privileges.
    def self.build_app_token_with_privilege(
        app_id, app_certificate, channel_name, rtc_account, rtm_account,
        rtc_role, token_expire, privilege_expire)
      access_token = AgoraDynamicKey2::AccessToken.new(app_id, app_certificate, token_expire)

      service_chat = AgoraDynamicKey2::ServiceChat.new
      service_chat.add_privilege(AgoraDynamicKey2::ServiceChat::PRIVILEGE_APP, token_expire)
      access_token.add_service(service_chat)

      service_rtc = AgoraDynamicKey2::ServiceRtc.new(channel_name, rtc_account)

      service_rtc.add_privilege(AgoraDynamicKey2::ServiceRtc::PRIVILEGE_JOIN_CHANNEL, privilege_expire)
      if rtc_role == AgoraDynamicKey2::RtcTokenBuilder::ROLE_PUBLISHER
        service_rtc.add_privilege(AgoraDynamicKey2::ServiceRtc::PRIVILEGE_PUBLISH_AUDIO_STREAM, privilege_expire)
        service_rtc.add_privilege(AgoraDynamicKey2::ServiceRtc::PRIVILEGE_PUBLISH_VIDEO_STREAM, privilege_expire)
        service_rtc.add_privilege(AgoraDynamicKey2::ServiceRtc::PRIVILEGE_PUBLISH_DATA_STREAM, privilege_expire)
      end
      access_token.add_service(service_rtc)

      service_rtm = AgoraDynamicKey2::ServiceRtm.new(rtm_account)
      service_rtm.add_privilege(AgoraDynamicKey2::ServiceRtm::PRIVILEGE_JOIN_LOGIN, token_expire)
      access_token.add_service(service_rtm)

      access_token.build
    end
  end
end
