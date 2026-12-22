import { beforeAll, describe, expect, test } from "bun:test";
import { resolve } from "node:path";
import packageJson from "../package.json";

const packageRoot = resolve(import.meta.dir, "..");
let packedFiles: string[];

describe("npm package", () => {
  beforeAll(() => {
    const build = Bun.spawnSync(["bun", "run", "build"], { cwd: packageRoot });
    if (build.exitCode !== 0) {
      throw new Error(`Plugin build failed: ${build.stderr.toString()}`);
    }
    const pack = Bun.spawnSync(["bun", "pm", "pack", "--dry-run"], {
      cwd: packageRoot,
    });
    if (pack.exitCode !== 0) {
      throw new Error(`Pack failed: ${pack.stderr.toString()}`);
    }
    packedFiles = [
      ...pack.stdout.toString().matchAll(/^packed \S+ (\S+)$/gm),
    ].map((m) => m[1]!);
  });

  test("ships the compiled entry point and declarations, and no bundle", () => {
    expect(packedFiles).toContain("dist/index.js");
    expect(packedFiles).toContain("dist/index.d.ts");
    expect(packedFiles).toContain("dist/src/HttpPlugin.d.ts");
    expect(packedFiles).toContain("dist/src/schema/httpConfigSchema.d.ts");
    expect(packedFiles).toContain("dist/package.json");
    expect(packedFiles).not.toContain("dist/bundle.js");
  });

  test("keeps the API package as a bare import in the built JS", async () => {
    const built = await Bun.file(
      resolve(packageRoot, "dist/src/HttpPlugin.js"),
    ).text();
    expect(built).toContain('from "@flowscripter/pluggable-io-framework-api"');
  });

  test("the built plugin declares the API range from the peer dependency", async () => {
    const api = "@flowscripter/pluggable-io-framework-api";
    const builtPlugin = (
      await import(resolve(packageRoot, "dist/src/HttpPlugin.js"))
    ).default;
    expect(builtPlugin.sharedModules).toEqual({
      [api]: packageJson.peerDependencies[api],
    });
  });
});
