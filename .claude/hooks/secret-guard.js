#!/usr/bin/env node
/**
 * PreToolUse hook — blocks Edit/Write/NotebookEdit tool calls that contain hardcoded secrets.
 *
 * Exit codes:
 *   0  → clean, write proceeds
 *   2  → secret detected, write is blocked and stderr is fed back to Claude
 */

const PATTERNS = [
	["Anthropic API key",          /sk-ant-[A-Za-z0-9_-]{30,}/],
	["OpenAI / Stripe key",        /sk-[a-zA-Z0-9_-]{20,}/],
	["GitHub token (classic)",     /ghp_[A-Za-z0-9]{30,}/],
	["GitHub fine-grained PAT",    /github_pat_[A-Za-z0-9_]{40,}/],
	["Slack bot token",            /xoxb-[0-9A-Za-z-]{50,}/],
	["Slack user token",           /xoxp-[0-9A-Za-z-]{50,}/],
	["Google API key",             /AIza[0-9A-Za-z_-]{35}/],
	["AWS secret access key",      /aws.{0,20}secret.{0,20}["'][A-Za-z0-9/+=]{40}["']/i],
	["PEM private key",            /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
	["Hardcoded password",         /(?:password|passwd|pwd)\s*[:=]\s*["'][^"']{6,}["']/i],
	["Hardcoded API key",          /(?:api_key|apikey|api_secret)\s*[:=]\s*["'][^"']{8,}["']/i],
	["Hardcoded secret",           /(?:secret_key|client_secret)\s*[:=]\s*["'][^"']{8,}["']/i],
];

const SAFE_SUFFIXES = [".example", ".sample", ".template"];
const SAFE_NAMES = new Set(["CLAUDE.md", "secret-guard.js"]);

function redact(value) {
	const visible = Math.min(6, value.length);
	return value.slice(0, visible) + "*".repeat(Math.max(4, value.length - visible));
}

function extractContent(tool, inp) {
	if (tool === "Write")        return [inp.file_path ?? "", inp.content ?? ""];
	if (tool === "Edit")         return [inp.file_path ?? "", inp.new_string ?? ""];
	if (tool === "NotebookEdit") return [inp.notebook_path ?? "", inp.new_source ?? ""];
	return ["", ""];
}

function main(raw) {
	let data;
	try {
		data = JSON.parse(raw);
	} catch {
		process.exit(0);
	}

	const tool = data?.tool_name ?? "";
	const inp = data?.tool_input;
	if (!inp || typeof inp !== "object") process.exit(0);

	const [filePath, content] = extractContent(tool, inp);
	if (!content) process.exit(0);

	const basename = filePath ? filePath.replace(/.*[\\/]/, "") : "";

	if (SAFE_NAMES.has(basename) || SAFE_SUFFIXES.some(s => basename.endsWith(s))) {
		process.exit(0);
	}

	const hits = [];
	for (const [label, pattern] of PATTERNS) {
		const match = content.match(pattern);
		if (match) hits.push([label, redact(match[0])]);
	}

	if (hits.length) {
		const fileLabel = basename ? ` in ${basename}` : "";
		const lines = [
			`Secret guard blocked write${fileLabel}: hardcoded credential(s) detected.\n`,
			"Detected:",
			...hits.map(([label, redacted]) => `  • ${label}: ${redacted}`),
			"",
			"Fix: store secrets in environment variables or a .env file.",
			"Never hardcode credentials in source files.",
		];
		process.stderr.write(lines.join("\n") + "\n");
		process.exit(2);
	}

	process.exit(0);
}

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", chunk => { input += chunk; });
process.stdin.on("end", () => main(input));
