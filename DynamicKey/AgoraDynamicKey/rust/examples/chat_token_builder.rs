use agora_token::chat_token_builder;
use agora_token::rtc_token_builder::ROLE_PUBLISHER;
use std::env;

fn main() {
    // Need to set environment variable AGORA_APP_ID
    let app_id = env::var("AGORA_APP_ID").unwrap();
    // Need to set environment variable AGORA_APP_CERTIFICATE
    let app_certificate = env::var("AGORA_APP_CERTIFICATE").unwrap();

    let user_uuid = "a7180cb0-1d4a-11ed-9210-89ff47c9da5e";
    let channel_name = "7d72365eb983485397e3e3f9d460bdda";
    let rtc_account = "2882341273";
    let rtm_account = "2882341273";
    let rtc_role = ROLE_PUBLISHER;
    let token_expiration_in_seconds = 3600;
    let privilege_expiration_in_seconds = 3600;

    println!("App Id: {}", app_id);
    println!("App Certificate: {}", app_certificate);
    if app_id.is_empty() || app_certificate.is_empty() {
        println!("Need to set environment variable AGORA_APP_ID and AGORA_APP_CERTIFICATE");
        return;
    }

    match chat_token_builder::build_chat_app_token(&app_id, &app_certificate, token_expiration_in_seconds) {
        Ok(result) => println!("ChatAppToken: {}", result),
        Err(err) => println!("{}", err),
    }

    match chat_token_builder::build_chat_user_token(&app_id, &app_certificate, user_uuid, token_expiration_in_seconds) {
        Ok(result) => println!("ChatUserToken: {}", result),
        Err(err) => println!("{}", err),
    }

    match chat_token_builder::build_chat_user_token_with_privilege(
        &app_id, &app_certificate, user_uuid, channel_name, rtc_account, rtm_account,
        rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds,
    ) {
        Ok(result) => println!("Chat user with RTC and RTM: {}", result),
        Err(err) => println!("{}", err),
    }

    match chat_token_builder::build_chat_app_token_with_privilege(
        &app_id, &app_certificate, channel_name, rtc_account, rtm_account,
        rtc_role, token_expiration_in_seconds, privilege_expiration_in_seconds,
    ) {
        Ok(result) => println!("Chat app with RTC and RTM: {}", result),
        Err(err) => println!("{}", err),
    }
}
