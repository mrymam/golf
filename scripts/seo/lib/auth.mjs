/** gcloud の Application Default Credentials からアクセストークンを取る。
 *
 * サービスアカウントの鍵も refresh token も .env に置かない。初回だけ
 * `pnpm seo:login` で認可すれば、以後は gcloud が勝手に更新してくれる。
 *
 * **仕事用の ADC を上書きしないこと。** gcloud の設定は
 * ~/.config/gcloud/ に1つしかないので、ここで認可すると
 * 普段使っているアカウントの ADC が差し替わってしまう。
 * CLOUDSDK_CONFIG でこのリポジトリ専用のディレクトリに分けている。
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { loadEnv } from "../../check/lib/env.mjs";

/** Search Console と GA4 の読み取りだけ。書き込み権限は要求しない。 */
export const SCOPES = [
  "https://www.googleapis.com/auth/webmasters.readonly",
  "https://www.googleapis.com/auth/analytics.readonly",
];

const DEFAULT_CONFIG_DIR = "~/.config/gcloud-mrymam-golf";

function expand(p) {
  return p.startsWith("~") ? path.join(os.homedir(), p.slice(1)) : p;
}

/** このツールが使う gcloud 設定ディレクトリ。 */
export function configDir() {
  loadEnv();
  return expand(process.env.GCLOUD_CONFIG_DIR || DEFAULT_CONFIG_DIR);
}

function gcloud(args, { inherit = false } = {}) {
  return execFileSync("gcloud", args, {
    encoding: "utf-8",
    env: { ...process.env, CLOUDSDK_CONFIG: configDir() },
    stdio: inherit ? "inherit" : ["ignore", "pipe", "pipe"],
  });
}

/** ブラウザを開いて認可する（初回と、スコープを足したとき）。 */
export function login() {
  const dir = configDir();
  fs.mkdirSync(dir, { recursive: true });
  console.log(`gcloud 設定ディレクトリ: ${dir}（仕事用の ADC とは別）`);
  gcloud(
    ["auth", "application-default", "login", `--scopes=${["openid", "email", ...SCOPES].join(",")}`],
    { inherit: true }
  );

  loadEnv();
  const project = process.env.GOOGLE_CLOUD_PROJECT;
  if (project) {
    gcloud(["auth", "application-default", "set-quota-project", project], { inherit: true });
  }
}

/** ADC ファイルの中身（無ければ null）。 */
export function adc() {
  const file = path.join(configDir(), "application_default_credentials.json");
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {
    return null;
  }
}

/** 割り当て（クォータ）を付けるプロジェクト。
 *
 *  gcloud の OAuth クライアントで Search Console / GA4 を叩くときは、
 *  どのプロジェクトの枠を使うかを x-goog-user-project で示す必要がある。 */
export function quotaProject() {
  loadEnv();
  return process.env.GOOGLE_CLOUD_PROJECT || adc()?.quota_project_id || "";
}

let cached = "";

export function accessToken() {
  if (cached) return cached;
  try {
    cached = gcloud(["auth", "application-default", "print-access-token"]).trim();
  } catch (e) {
    const detail = String(e.stderr || e.message || "")
      .trim()
      .split("\n")
      .slice(-3)
      .join("\n        ");
    throw new Error(`アクセストークンを取得できません。\`pnpm seo:login\` で認可してください。\n        ${detail}`);
  }
  return cached;
}
