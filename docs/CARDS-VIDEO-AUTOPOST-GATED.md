# ATHAR — Cards & Video Auto-Post Gated Specification

Status at `3.27.0` (cache `v93`, branch `antigravity/117-riyad-cards-video`).
All automated posting / cross-posting platforms are **GATED (Not connected)**. No OAuth tokens, login flows, webhooks, or posting code exist in the app. Every share in `#studio` is strictly user-initiated.

## Per-Platform Gating Matrix

| Platform | Status | Consent | Preview | Quiet Times | Daily Cap | Source / Modesty Check | Revoke | Audit Log | ToS / Policy Gate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WhatsApp | Not connected — gated | Explicit per-post & account opt-in | Mandatory rendered preview before send | Prayer-aware quiet times enforced | Max daily cap configurable | Locked source chip + no people/prophet imagery | One-tap disconnect + wipe token | Local timestamped audit | WhatsApp Business API ToS & opt-in policy |
| Telegram | Not connected — gated | Explicit channel/bot authorization | Mandatory preview | Prayer-aware | Max daily cap | Locked source chip + modesty checklist | Revoke bot token | Local timestamped audit | Telegram Bot API ToS |
| Instagram | Not connected — gated | Explicit Meta Graph API consent | Mandatory preview + alt text | Prayer-aware | Max daily cap | Locked source chip + captions/alt required | Revoke OAuth grant | Local timestamped audit | Meta Platform Terms & Content Publishing API |
| TikTok | Not connected — gated | Explicit Content Posting API consent | Mandatory 9:16 preview + audio disclosure | Prayer-aware | Max daily cap | Locked source chip + music-free check | Revoke OAuth grant | Local timestamped audit | TikTok Developer Terms & API Review |
| YouTube | Not connected — gated | Explicit Data API v3 consent | Mandatory preview + metadata | Prayer-aware | Max daily cap | Locked source chip + audio rights proof | Revoke Google grant | Local timestamped audit | YouTube API Services ToS |
| X | Not connected — gated | Explicit OAuth 2.0 consent | Mandatory preview + alt text | Prayer-aware | Max daily cap | Locked source chip + modesty check | Revoke OAuth grant | Local timestamped audit | X Developer Policy & Automation Rules |

## Hard Gates Before Any Auto-Post Can Ship
1. Explicit Arwa + Legal + Privacy sign-off per platform.
2. Verified server-side OAuth token storage with instant revoke.
3. No unmoderated UGC, no AI fatwa, no unlicensed recitation audio.
4. Scholar review for any non-scripture khatira templates before external automation.
