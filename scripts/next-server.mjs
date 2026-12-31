import { spawn } from "node:child_process";
import path from "node:path";

/**
 * 启动已构建好的 Next.js 生产服务（调用前需先执行 `npm run build`）。
 * 等待 stdout/stderr 出现 "Ready in"，返回 { baseUrl, stop }。
 */
export async function startNextServer(port, { timeoutMs = 60000 } = {}) {
  const cwd = process.cwd();
  const nextBin = path.join(cwd, "node_modules", "next", "dist", "bin", "next");
  const child = spawn(process.execPath, [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"], {
    cwd,
    env: { ...process.env, NODE_ENV: "production" },
    stdio: ["ignore", "pipe", "pipe"],
  });

  let output = "";
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Next server did not become ready within ${timeoutMs}ms.\n${output}`));
    }, timeoutMs);
    const onData = (chunk) => {
      output += chunk.toString();
      if (/Ready in/i.test(output)) {
        clearTimeout(timer);
        resolve(true);
      }
    };
    child.stdout.on("data", onData);
    child.stderr.on("data", onData);
    child.once("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Next server exited early (code ${code}).\n${output}`));
    });
  });

  const stop = async () => {
    if (child.exitCode !== null) return;
    await new Promise((resolve) => {
      const killTimer = setTimeout(() => child.kill("SIGKILL"), 5000);
      child.once("exit", () => {
        clearTimeout(killTimer);
        resolve();
      });
      child.kill("SIGTERM");
    });
  };

  return { baseUrl: `http://127.0.0.1:${port}`, stop };
}
