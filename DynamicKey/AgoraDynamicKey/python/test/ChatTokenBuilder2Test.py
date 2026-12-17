# -*- coding: utf-8 -*-
__copyright__ = "Copyright (c) 2014-2017 Agora.io, Inc."

import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from src.ChatTokenBuilder2 import *
from src.RtcTokenBuilder2 import Role_Publisher, Role_Subscriber


class ChatTokenBuilder2Test(unittest.TestCase):
    def setUp(self):
        """Create Chat token fixtures shared by each test."""
        self.__app_id = '970CA35de60c44645bbae8a215061b33'
        self.__app_cert = '5CFd2fd1755d40ecb72977518be15d3b'
        self.__user_id = '2882341273'
        self.__expire = 600

    def test_user_token(self):
        """Build and parse a Chat token with user privileges."""
        token = ChatTokenBuilder.build_user_token(self.__app_id, self.__app_cert, self.__user_id, self.__expire)
        parser = AccessToken()
        parser.from_string(token)

        self.assertEqual(parser._AccessToken__app_id, self.__app_id.encode('utf-8'))
        self.assertEqual(parser._AccessToken__expire, self.__expire)
        services = parser.get_services(ServiceChat.kServiceType)
        self.assertEqual(len(services), 1)
        parser_service = services[0]

        self.assertEqual(parser_service._ServiceChat__user_id, self.__user_id.encode('utf-8'))
        self.assertIn(ServiceChat.kPrivilegeUser, parser_service._Service__privileges)
        self.assertEqual(parser_service._Service__privileges[ServiceChat.kPrivilegeUser], self.__expire)
        self.assertNotIn(ServiceChat.kPrivilegeApp, parser_service._Service__privileges)

    def test_app_token(self):
        """Build and parse a Chat token with application privileges."""
        token = ChatTokenBuilder.build_app_token(self.__app_id, self.__app_cert, self.__expire)
        parser = AccessToken()
        parser.from_string(token)

        self.assertEqual(parser._AccessToken__app_id, self.__app_id.encode('utf-8'))
        self.assertEqual(parser._AccessToken__expire, self.__expire)
        services = parser.get_services(ServiceChat.kServiceType)
        self.assertEqual(len(services), 1)
        parser_service = services[0]

        self.assertIn(ServiceChat.kPrivilegeApp, parser_service._Service__privileges)
        self.assertEqual(parser_service._Service__privileges[ServiceChat.kPrivilegeApp], self.__expire)
        self.assertNotIn(ServiceChat.kPrivilegeUser, parser_service._Service__privileges)

    def test_user_token_with_privilege(self):
        """Verify Chat user access, RTC role and RTM login in a single token."""
        token = ChatTokenBuilder.build_user_token_with_privilege(
            self.__app_id, self.__app_cert, self.__user_id, 'room', 'rtc-user', 'rtm-user',
            Role_Publisher, self.__expire, 120)
        parser = AccessToken()
        self.assertTrue(parser.from_string(token))
        self.assertTrue(parser.verify_signature(self.__app_cert))
        chat = parser.get_services(ServiceChat.kServiceType)[0]
        rtc = parser.get_services(ServiceRtc.kServiceType)[0]
        rtm = parser.get_services(ServiceRtm.kServiceType)[0]
        self.assertEqual(chat._Service__privileges, {ServiceChat.kPrivilegeUser: self.__expire})
        self.assertEqual(len(rtc._Service__privileges), 4)
        self.assertEqual(rtc._Service__privileges[ServiceRtc.kPrivilegeJoinChannel], 120)
        self.assertEqual(rtm._Service__privileges[ServiceRtm.kPrivilegeLogin], self.__expire)

    def test_app_token_with_privilege(self):
        """Verify Chat app access, RTC role and RTM login in a single token."""
        token = ChatTokenBuilder.build_app_token_with_privilege(
            self.__app_id, self.__app_cert, 'room', 'rtc-user', 'rtm-user',
            Role_Subscriber, self.__expire, 120)
        parser = AccessToken()
        self.assertTrue(parser.from_string(token))
        self.assertTrue(parser.verify_signature(self.__app_cert))
        chat = parser.get_services(ServiceChat.kServiceType)[0]
        rtc = parser.get_services(ServiceRtc.kServiceType)[0]
        rtm = parser.get_services(ServiceRtm.kServiceType)[0]
        self.assertEqual(chat._Service__privileges, {ServiceChat.kPrivilegeApp: self.__expire})
        self.assertEqual(len(rtc._Service__privileges), 1)
        self.assertEqual(rtc._Service__privileges[ServiceRtc.kPrivilegeJoinChannel], 120)
        self.assertEqual(rtm._Service__privileges[ServiceRtm.kPrivilegeLogin], self.__expire)
