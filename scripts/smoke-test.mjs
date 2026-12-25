import { spawn } from "node:child_process";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const PORT = "3001";
const BASE_URL = `http://127.0.0.1:${PORT}`;
const nextBin = resolve(process.cwd(), "node_modules", "next", "dist", "bin", "next");

console.log("Iniciando servidor Next.js para smoke tests...");
const server = spawn(process.execPath, [nextBin, "start", "-H", "127.0.0.1", "-p", PORT], {
  shell: false,
  windowsHide: true,
  stdio: ["ignore", "pipe", "pipe"],
});

async function stopServer() {
  if (!server || server.killed || server.exitCode !== null) {
    return;
  }
  await new Promise((resolveStop) => {
    const forceTimer = setTimeout(() => {
      if (server.exitCode === null) {
        if (process.platform === "win32" && server.pid) {
          spawn("taskkill", ["/pid", String(server.pid), "/f", "/t"], {
            shell: false,
            windowsHide: true,
            stdio: "ignore",
          }).on("close", () => resolveStop());
          return;
        }
        server.kill("SIGKILL");
      }
      resolveStop();
    }, 5000);

    server.once("exit", () => {
      clearTimeout(forceTimer);
      resolveStop();
    });

    server.kill("SIGTERM");
  });
}

let serverReady = false;
server.stdout.on("data", (data) => {
  const msg = data.toString();
  if (msg.includes("Ready") || msg.includes("127.0.0.1")) {
    serverReady = true;
  }
});

let exitCode = 0;

try {
  // Esperar a que el servidor responda HTTP 200 (máximo 15s)
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.status === 200) {
        serverReady = true;
        break;
      }
    } catch {
      // Aún iniciando
    }
    await new Promise((r) => setTimeout(r, 500));
  }

  if (!serverReady) {
    throw new Error("El servidor Next.js no inició a tiempo en " + BASE_URL);
  }

  console.log("1. Probando Home ('/')");
  const homeRes = await fetch(`${BASE_URL}/`);
  console.log(`   Status: ${homeRes.status}`);
  assert.equal(homeRes.status, 200);
  const homeHtml = await homeRes.text();
  assert.ok(homeHtml.includes("Andre Acosta"), "Home debe incluir el nombre del profesional");
  assert.ok(homeHtml.includes("Kerigma"), "Home debe incluir a Kerigma");
  assert.ok(homeHtml.includes("HIS UPeU"), "Home debe incluir a HIS UPeU");
  assert.ok(!homeHtml.includes("FinaTrack — Gestión"), "Home NO debe mostrar a FinaTrack mientras esté inédito");

  console.log("2. Probando Estudio de Caso Kerigma ('/projects/kerigma')");
  const kRes = await fetch(`${BASE_URL}/projects/kerigma`);
  console.log(`   Status: ${kRes.status}`);
  assert.equal(kRes.status, 200);
  const kHtml = await kRes.text();
  assert.ok(kHtml.includes("Kerigma"), "Debe renderizar Kerigma");
  assert.ok(kHtml.includes("Sistema de Gestión Misionera"), "Debe renderizar el subtítulo");

  console.log("3. Probando Estudio de Caso HIS UPeU ('/projects/his-upeu')");
  const hRes = await fetch(`${BASE_URL}/projects/his-upeu`);
  console.log(`   Status: ${hRes.status}`);
  assert.equal(hRes.status, 200);
  const hHtml = await hRes.text();
  assert.ok(hHtml.includes("HIS UPeU"), "Debe renderizar HIS UPeU");

  console.log("4. Probando Proyecto Inédito FinaTrack ('/projects/finatrack') -> Debe responder 404");
  const fRes = await fetch(`${BASE_URL}/projects/finatrack`);
  console.log(`   Status: ${fRes.status}`);
  assert.equal(fRes.status, 404, "Ruta no publicada debe responder 404 Not Found");

  console.log("5. Probando Sitemap ('/sitemap.xml')");
  const sRes = await fetch(`${BASE_URL}/sitemap.xml`);
  console.log(`   Status: ${sRes.status}`);
  assert.equal(sRes.status, 200);
  const sXml = await sRes.text();
  assert.ok(sXml.includes("/projects/kerigma"));
  assert.ok(sXml.includes("/projects/his-upeu"));
  assert.ok(!sXml.includes("/projects/finatrack"), "Sitemap no debe contener FinaTrack");

  console.log("\nTODOS LOS SMOKE TESTS PASARON SATISFACTORIAMENTE!");
} catch (error) {
  console.error("Smoke test falló:", error);
  exitCode = 1;
} finally {
  await stopServer();
}

process.exit(exitCode);
