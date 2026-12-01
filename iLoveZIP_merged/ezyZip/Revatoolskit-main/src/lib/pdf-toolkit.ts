import { createQpdfRunner } from "qpdf-run";

type QpdfRunner = Awaited<ReturnType<typeof createQpdfRunner>>;
type PdfInput = Uint8Array | ArrayBuffer;

let runnerPromise: Promise<QpdfRunner> | null = null;

const INPUT_NAME = "input.pdf";

async function getRunner(): Promise<QpdfRunner> {
  if (!runnerPromise) {
    runnerPromise = createQpdfRunner({
      workerUrl: new URL("qpdf-run/worker", import.meta.url).href,
      qpdfJsUrl: new URL("qpdf-run/qpdf.js", import.meta.url).href,
      wasmUrl: new URL("qpdf-run/qpdf.wasm", import.meta.url).href,
      timeoutMs: 120000,
      env: "browser",
    }).catch((error) => {
      runnerPromise = null;
      throw error;
    });
  }

  return runnerPromise;
}

function toBytes(input: PdfInput): Uint8Array<ArrayBuffer> {
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  const copy = new Uint8Array(input.byteLength);
  copy.set(input);
  return copy;
}

async function runQpdf(
  input: PdfInput,
  args: string[],
  outputName?: string
) {
  const runner = await getRunner();
  const result = await runner.run({
    inputs: { [INPUT_NAME]: toBytes(input) },
    args,
    outputs: outputName ? [outputName] : [],
  });

  if (!result.ok) {
    const details = result.stderr.join("\n") || result.stdout.join("\n");
    throw new Error(details || `qpdf failed with exit code ${result.exitCode ?? "unknown"}.`);
  }

  return result;
}

async function runWithOutput(
  input: PdfInput,
  args: string[],
  outputName = "output.pdf"
): Promise<Uint8Array> {
  const result = await runQpdf(input, args, outputName);
  const output = result.outputs[outputName];
  if (!output) throw new Error("qpdf did not return the requested PDF output.");
  return new Uint8Array(output);
}

/**
 * Run qpdf in a browser Web Worker. PDF bytes stay on the user's device.
 * The worker and WASM assets are emitted by the bundler from qpdf-run's
 * documented package export paths.
 */
export async function getPdfToolkit() {
  return {
    async compress(
      input: PdfInput,
      options: { compressionLevel?: number; objectStreams?: boolean } = {}
    ): Promise<Uint8Array> {
      const level = Math.max(1, Math.min(9, Math.round(options.compressionLevel ?? 6)));
      const objectStreams = options.objectStreams !== false;
      const args = [
        "--stream-data=compress",
        "--recompress-flate",
        `--compression-level=${level}`,
        `--object-streams=${objectStreams ? "generate" : "disable"}`,
        "--",
        INPUT_NAME,
        "compressed.pdf",
      ];
      return runWithOutput(input, args, "compressed.pdf");
    },

    async lock(
      input: PdfInput,
      options: { userPassword: string; ownerPassword: string; keyLength: 256 }
    ): Promise<Uint8Array> {
      if (options.keyLength !== 256) {
        throw new Error("Only AES-256 PDF encryption is supported.");
      }
      return runWithOutput(
        input,
        [
          "--encrypt",
          options.userPassword,
          options.ownerPassword,
          "256",
          "--",
          INPUT_NAME,
          "protected.pdf",
        ],
        "protected.pdf"
      );
    },

    async isEncrypted(input: PdfInput): Promise<boolean> {
      const result = await runQpdf(input, ["--show-encryption", INPUT_NAME]);
      const outputLines = result.stdout.map((line) => line.trim());
      if (outputLines.includes("File is encrypted")) return true;
      if (outputLines.includes("File is not encrypted")) return false;
      throw new Error("qpdf did not report the PDF encryption status.");
    },

    async requiresPassword(input: PdfInput): Promise<boolean> {
      try {
        await runWithOutput(
          input,
          ["--decrypt", "--", INPUT_NAME, "password-check.pdf"],
          "password-check.pdf"
        );
        return false;
      } catch (error) {
        const errorInfo = error as { message?: string; code?: string; stderr?: string[] };
        const details = [
          errorInfo.message || String(error),
          errorInfo.code || "",
          ...(errorInfo.stderr || []),
        ].join(" ");
        if (
          errorInfo.code === "QPDF_EXEC_FAILED" ||
          /password|encrypted|invalid password|incorrect password/i.test(details)
        ) {
          return true;
        }
        throw error;
      }
    },

    async unlock(
      input: PdfInput,
      options: { password: string }
    ): Promise<Uint8Array> {
      return runWithOutput(
        input,
        [
          `--password=${options.password}`,
          "--decrypt",
          "--",
          INPUT_NAME,
          "unlocked.pdf",
        ],
        "unlocked.pdf"
      );
    },
  };
}
