#!/usr/bin/env node
/**
 * PreToolUse hook — blocks Write/Edit calls that would result in a file exceeding 500 lines.
 *
 * Exit codes:
 *   0 → allowed
 *   2 → blocked (stderr message fed back to Claude)
 */

import { readFileSync } from "fs";

const LINE_LIMIT = 1000;

function getResultingContent(toolName, toolInput) {
	if (toolName === "Write") {
		return [toolInput.file_path ?? "", toolInput.content ?? ""];
	}

	if (toolName === "Edit") {
		const filepath = toolInput.file_path ?? "";
		const oldString = toolInput.old_string ?? "";
		const newString = toolInput.new_string ?? "";
		try {
			const current = readFileSync(filepath, "utf8");
			return [filepath, current.replace(oldString, newString)];
		} catch {
			return [filepath, null];
		}
	}

	return ["", null];
}

function main(raw) {
	let data;
	try {
		data = JSON.parse(raw);
	} catch {
		process.exit(0);
	}

	const toolName = data?.tool_name ?? "";
	if (toolName !== "Write" && toolName !== "Edit") process.exit(0);

	const [filepath, content] = getResultingContent(toolName, data?.tool_input ?? {});
	if (!content) process.exit(0);

	const lines = content.split("\n").length;
	if (lines > LINE_LIMIT) {
		process.stderr.write(
			`Blocked: '${filepath}' would be ${lines} lines (limit: ${LINE_LIMIT}).\n` +
			`Split it into smaller, focused modules before writing.\n`
		);
		process.exit(2);
	}

	process.exit(0);
}

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", chunk => { input += chunk; });
process.stdin.on("end", () => main(input));
