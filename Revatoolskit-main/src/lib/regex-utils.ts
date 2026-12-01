export interface RegexMatchResult {
  index: number;
  length: number;
  value: string;
  groups: string[];
}

export interface RegexTestInput {
  pattern: string;
  flags: string;
  testText: string;
  substitution: string;
}

export interface RegexTestOutput {
  matches: RegexMatchResult[];
  replacedText: string;
  truncated: boolean;
}

export function runRegexTest(input: RegexTestInput): RegexTestOutput {
  const { pattern, flags, testText, substitution } = input;
  if (pattern.length > 256) throw new Error("Regex patterns must be 256 characters or shorter.");
  if (testText.length > 10000) throw new Error("Test text must be 10,000 characters or shorter.");
  if (substitution.length > 1000) throw new Error("Replacement text must be 1,000 characters or shorter.");

  const regex = new RegExp(pattern, flags);
  const matches: RegexMatchResult[] = [];
  let truncated = false;

  if (flags.includes("g")) {
    let match: RegExpExecArray | null;
    while ((match = regex.exec(testText)) !== null) {
      if (matches.length >= 1000) {
        truncated = true;
        break;
      }
      matches.push({
        index: match.index,
        length: match[0].length,
        value: match[0],
        groups: Array.from(match).slice(1) as string[],
      });
      if (match[0].length === 0) {
        const nextCodePoint = testText.codePointAt(regex.lastIndex);
        regex.lastIndex += flags.includes("u") && nextCodePoint !== undefined && nextCodePoint > 0xffff ? 2 : 1;
      }
    }
  } else {
    const match = regex.exec(testText);
    if (match) {
      matches.push({
        index: match.index,
        length: match[0].length,
        value: match[0],
        groups: Array.from(match).slice(1) as string[],
      });
    }
  }

  const replaceRegex = new RegExp(pattern, flags);
  const replacedText = testText.replace(replaceRegex, substitution);
  return { matches, replacedText, truncated };
}
