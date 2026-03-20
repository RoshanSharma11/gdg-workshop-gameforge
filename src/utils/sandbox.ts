export function escapeClosingScriptTags(input: string): string {
  return input.replace(/<\/script>/gi, "<\\/script>");
}

export function generateIframeContent(html: string, css: string, js: string): string {
  const safeJs = escapeClosingScriptTags(js);

  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      :root { color-scheme: dark; }
      html, body { margin: 0; padding: 0; overflow: hidden; }
      body { font-family: ui-sans-serif, system-ui, sans-serif; }
      ${css}
    </style>
  </head>
  <body>
    ${html}
    <script>
      const writeError = (title, detail) => {
        const pre = document.createElement("pre");
        pre.style.cssText = "position:fixed;bottom:0;left:0;right:0;margin:0;padding:12px;background:#2a1020;color:#ffc8d8;max-height:45vh;overflow:auto;font:12px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;";
        pre.textContent = title + "\\n" + detail;
        document.body.appendChild(pre);
      };

      window.addEventListener("error", (event) => {
        writeError("Runtime Error", String(event.error || event.message));
      });

      window.addEventListener("unhandledrejection", (event) => {
        writeError("Unhandled Promise Rejection", String(event.reason));
      });

      try {
        ${safeJs}
      } catch (error) {
        writeError("Execution Error", String(error));
      }
    <\/script>
  </body>
</html>`;
}
