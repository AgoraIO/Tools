# -*- coding: utf-8 -*-
__copyright__ = "Copyright (c) 2014-2024 Agora.io, Inc."

import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from src.RtcTokenBuilder2 import Role_Publisher
from src.ChatTokenBuilder2 import *


def main():
    # Need to set environment variable AGORA_APP_ID
    app_id = os.environ.get("AGORA_APP_ID")
    # Need to set environment variable AGORA_APP_CERTIFICATE
    app_certificate = os.environ.get("AGORA_APP_CERTIFICATE")

    user_id = "2882341273"
    channel_name = "7d72365eb983485397e3e3f9d460bdda"
    rtc_account = "2882341273"
    rtm_account = "2882341273"
    rtc_role = Role_Publisher
    token_expiration_in_seconds = 3600
    privilege_expiration_in_seconds = 3600

    print("App Id: %s" % app_id)
    print("App Certificate: %s" % app_certificate)
    if not app_id or not app_certificate:
        print("Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE")
        return
    
    token = ChatTokenBuilder.build_user_token(app_id, app_certificate, user_id, token_expiration_in_seconds)
    print("Chat user token: {}".format(token))

    token = ChatTokenBuilder.build_app_token(app_id, app_certificate, token_expiration_in_seconds)
    print("Chat app token: {}".format(token))

    token = ChatTokenBuilder.build_user_token_with_privilege(
        app_id, app_certificate, user_id, channel_name, rtc_account, rtm_account,
        rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds)
    print("Chat user with RTC and RTM: {}".format(token))

    token = ChatTokenBuilder.build_app_token_with_privilege(
        app_id, app_certificate, channel_name, rtc_account, rtm_account,
        rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds)
    print("Chat app with RTC and RTM: {}".format(token))


if __name__ == "__main__":
    main()
