import { runRegexTest, type RegexTestInput } from "../lib/regex-utils";

const workerScope = self as unknown as {
  onmessage: ((event: MessageEvent<RegexTestInput>) => void) | null;
  postMessage: (message: unknown) => void;
};

workerScope.onmessage = (event: MessageEvent<RegexTestInput>) => {
  try {
    const result = runRegexTest(event.data);
    workerScope.postMessage({ ok: true, ...result });
  } catch (error) {
    workerScope.postMessage({
      ok: false,
      error: error instanceof Error ? error.message : "Invalid regular expression.",
    });
  }
};

export {};
