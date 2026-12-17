/**
 * run this test with command:
 * nodeunit ChatTokenBuilderTest.js
 * see https://github.com/caolan/nodeunit
 */
const ChatTokenBuilder = require("../src/ChatTokenBuilder").ChatTokenBuilder;
const { Role } = require("../src/RtcTokenBuilder2");
const { AccessToken2, ServiceChat, ServiceRtc, ServiceRtm, kChatServiceType, kRtcServiceType, kRtmServiceType } = require("../src/AccessToken2");

const appId = "970CA35de60c44645bbae8a215061b33";
const appCertificate = "5CFd2fd1755d40ecb72977518be15d3b";
const userUuid = "2882341273";
const expire = 600;

// Verifies Chat user token generation and parsing.
exports.buildUserToken_Test = function (test) {
    let token = ChatTokenBuilder.buildUserToken(appId, appCertificate, userUuid, expire);
    let accessToken = new AccessToken2("", "", 0, 0);
    accessToken.from_string(token);
    const service = accessToken.getServices(kChatServiceType)[0];
    test.equal(appId, accessToken.appId);
    test.equal(expire, accessToken.expire);
    test.equal(userUuid, service.__user_id);
    test.equal(expire, service.__privileges[ServiceChat.kPrivilegeUser]);
    test.done();
};

// Verifies Chat application token generation and parsing.
exports.buildAppToken_Test = function (test) {
	let token = ChatTokenBuilder.buildAppToken(appId, appCertificate, expire);
    let accessToken = new AccessToken2("", "", 0, 0);
    accessToken.from_string(token);
    test.equal(appId, accessToken.appId);
    test.equal(expire, accessToken.expire);
    test.equal(expire, accessToken.getServices(kChatServiceType)[0].__privileges[ServiceChat.kPrivilegeApp]);
    test.done();
}

exports.buildUserTokenWithPrivilege_Test = function (test) {
    const token = ChatTokenBuilder.buildUserTokenWithPrivilege(
        appId, appCertificate, userUuid, "room", "rtc-user", "rtm-user", Role.PUBLISHER, expire, 120);
    const parsed = new AccessToken2("", "", 0, 0);
    test.ok(parsed.from_string(token));
    test.ok(parsed.verifySignature(appCertificate));
    const chat = parsed.getServices(kChatServiceType)[0]
    const rtc = parsed.getServices(kRtcServiceType)[0]
    const rtm = parsed.getServices(kRtmServiceType)[0]
    test.strictEqual(chat.__user_id.toString(), userUuid);
    test.strictEqual(chat.__privileges[ServiceChat.kPrivilegeUser], expire);
    test.strictEqual(Object.keys(chat.__privileges).length, 1);
    test.strictEqual(rtc.__uid.toString(), "rtc-user");
    test.strictEqual(Object.keys(rtc.__privileges).length, 4);
    test.strictEqual(rtc.__privileges[ServiceRtc.kPrivilegeJoinChannel], 120);
    test.strictEqual(rtm.__user_id.toString(), "rtm-user");
    test.strictEqual(rtm.__privileges[ServiceRtm.kPrivilegeLogin], expire);
    test.done();
};

exports.buildAppTokenWithPrivilege_Test = function (test) {
    const token = ChatTokenBuilder.buildAppTokenWithPrivilege(
        appId, appCertificate, "room", "rtc-user", "rtm-user", Role.SUBSCRIBER, expire, 120);
    const parsed = new AccessToken2("", "", 0, 0);
    test.ok(parsed.from_string(token));
    test.ok(parsed.verifySignature(appCertificate));
    const chat = parsed.getServices(kChatServiceType)[0]
    const rtc = parsed.getServices(kRtcServiceType)[0]
    const rtm = parsed.getServices(kRtmServiceType)[0]
    test.strictEqual(chat.__user_id.toString(), "");
    test.strictEqual(chat.__privileges[ServiceChat.kPrivilegeApp], expire);
    test.strictEqual(Object.keys(chat.__privileges).length, 1);
    test.strictEqual(rtc.__uid.toString(), "rtc-user");
    test.strictEqual(Object.keys(rtc.__privileges).length, 1);
    test.strictEqual(rtc.__privileges[ServiceRtc.kPrivilegeJoinChannel], 120);
    test.strictEqual(rtm.__user_id.toString(), "rtm-user");
    test.strictEqual(rtm.__privileges[ServiceRtm.kPrivilegeLogin], expire);
    test.done();
};
