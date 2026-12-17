require 'rspec'
require_relative '../../lib/dynamic_key2'

describe 'AgoraDynamicKey2::ChatTokenBuilder' do
  let(:app_id) { '970CA35de60c44645bbae8a215061b33' }
  let(:app_certificate) { '5CFd2fd1755d40ecb72977518be15d3b' }
  let(:user_id) { '2882341273' }
  let(:expire) { 600 }

  # Verifies Chat user token generation and parsing.
  it 'test_build_user_token' do
    token = AgoraDynamicKey2::ChatTokenBuilder.build_user_token(app_id, app_certificate, user_id, expire)
    access_token = AgoraDynamicKey2::AccessToken.new

    expect(access_token.parse(token)).to eq(true)
    service = access_token.get_services(AgoraDynamicKey2::ServiceChat::SERVICE_TYPE).first
    expect(service.uid).to eq(user_id)
    expect(service.privileges[AgoraDynamicKey2::ServiceChat::PRIVILEGE_USER]).to eq(expire)
    expect(access_token.verify_signature(app_certificate)).to eq(true)
  end

  # Verifies Chat application token generation and parsing.
  it 'test_build_app_token' do
    token = AgoraDynamicKey2::ChatTokenBuilder.build_app_token(app_id, app_certificate, expire)
    access_token = AgoraDynamicKey2::AccessToken.new

    expect(access_token.parse(token)).to eq(true)
    service = access_token.get_services(AgoraDynamicKey2::ServiceChat::SERVICE_TYPE).first
    expect(service.privileges[AgoraDynamicKey2::ServiceChat::PRIVILEGE_APP]).to eq(expire)
    expect(access_token.verify_signature(app_certificate)).to eq(true)
  end

  it 'builds a Chat user token with RTC and RTM privileges' do
    token = AgoraDynamicKey2::ChatTokenBuilder.build_user_token_with_privilege(
      app_id, app_certificate, user_id, 'room', 'rtc-user', 'rtm-user',
      AgoraDynamicKey2::RtcTokenBuilder::ROLE_PUBLISHER, expire, 120
    )
    parsed = AgoraDynamicKey2::AccessToken.new
    expect(parsed.parse(token)).to eq(true)
    expect(parsed.verify_signature(app_certificate)).to eq(true)
    chat = parsed.get_services(AgoraDynamicKey2::ServiceChat::SERVICE_TYPE).first
    rtc = parsed.get_services(AgoraDynamicKey2::ServiceRtc::SERVICE_TYPE).first
    rtm = parsed.get_services(AgoraDynamicKey2::ServiceRtm::SERVICE_TYPE).first
    expect(chat.privileges).to eq({ AgoraDynamicKey2::ServiceChat::PRIVILEGE_USER => expire })
    expect(rtc.privileges.size).to eq(4)
    expect(rtc.privileges[AgoraDynamicKey2::ServiceRtc::PRIVILEGE_JOIN_CHANNEL]).to eq(120)
    expect(rtm.privileges[AgoraDynamicKey2::ServiceRtm::PRIVILEGE_JOIN_LOGIN]).to eq(expire)
  end

  it 'builds a Chat app token with RTC and RTM privileges' do
    token = AgoraDynamicKey2::ChatTokenBuilder.build_app_token_with_privilege(
      app_id, app_certificate, 'room', 'rtc-user', 'rtm-user',
      AgoraDynamicKey2::RtcTokenBuilder::ROLE_SUBSCRIBER, expire, 120
    )
    parsed = AgoraDynamicKey2::AccessToken.new
    expect(parsed.parse(token)).to eq(true)
    expect(parsed.verify_signature(app_certificate)).to eq(true)
    chat = parsed.get_services(AgoraDynamicKey2::ServiceChat::SERVICE_TYPE).first
    rtc = parsed.get_services(AgoraDynamicKey2::ServiceRtc::SERVICE_TYPE).first
    rtm = parsed.get_services(AgoraDynamicKey2::ServiceRtm::SERVICE_TYPE).first
    expect(chat.privileges).to eq({ AgoraDynamicKey2::ServiceChat::PRIVILEGE_APP => expire })
    expect(rtc.privileges.size).to eq(1)
    expect(rtc.privileges[AgoraDynamicKey2::ServiceRtc::PRIVILEGE_JOIN_CHANNEL]).to eq(120)
    expect(rtm.privileges[AgoraDynamicKey2::ServiceRtm::PRIVILEGE_JOIN_LOGIN]).to eq(expire)
  end
end
