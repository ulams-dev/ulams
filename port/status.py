#!/usr/bin/env python3
"""Builds port/www/index.html from port/state. Run in a loop; reads only local files."""
import html, json, os, time

ROOT = os.path.dirname(os.path.abspath(__file__))
S = os.path.join(ROOT, "state")


def read(name, default=""):
    try:
        return open(os.path.join(S, name)).read().strip()
    except OSError:
        return default


def snippet(line):
    try:
        o = json.loads(line)
    except ValueError:
        return line[:240]
    kind = o.get("type", "?")
    msg = o.get("message", o)
    parts = []
    content = msg.get("content") if isinstance(msg, dict) else None
    if isinstance(content, list):
        for c in content:
            if not isinstance(c, dict):
                continue
            if c.get("type") == "text":
                parts.append(c.get("text", ""))
            elif c.get("type") == "tool_use":
                parts.append("TOOL %s %s" % (c.get("name"), json.dumps(c.get("input"))[:160]))
            elif c.get("type") == "tool_result":
                parts.append("RESULT %s" % str(c.get("content"))[:120])
    text = " ".join(parts) or json.dumps(o)[:200]
    return "%s: %s" % (kind, " ".join(text.split())[:240])


def main():
    pkgs = [p.strip() for p in open(os.path.join(ROOT, "packages.txt")) if p.strip()]
    rows, done, parked = [], 0, 0
    current = read("current", "not started")
    for p in pkgs:
        inv = os.path.join(ROOT, "packages", p, "inventory.md")
        ok = os.path.exists(inv) and "INVENTORY-COMPLETE" in open(inv).read()
        att = int(read("inv." + p + ".attempts", "0") or 0)
        if ok:
            state, done = "done", done + 1
        elif current.startswith("inventory of %s," % p):
            state = "running"
        elif att >= 3:
            state, parked = "parked", parked + 1
        elif att:
            state = "retry"
        else:
            state = "queued"
        rows.append((p, state, att, ""))
    trows, tdone, tparked = [], 0, 0
    tdir = os.path.join(ROOT, "tasks")
    for f in sorted(os.listdir(tdir)) if os.path.isdir(tdir) else []:
        if not f.endswith(".md"):
            continue
        t = f[:-3]
        att = int(read(t + ".attempts", "0") or 0)
        sup = read(t + ".interventions", "")
        if os.path.exists(os.path.join(ROOT, "done", t)):
            state, tdone = "done", tdone + 1
        elif os.path.exists(os.path.join(ROOT, "parked", t)):
            state, tparked = "parked", tparked + 1
        elif current.startswith("task %s," % t) or current.startswith("supervisor on %s," % t):
            state = "running"
        elif att:
            state = "retry"
        else:
            state = "queued"
        trows.append((t, state, att, ("supervisor x" + sup) if sup else ""))
    tail = []
    lf = read("current.log")
    if lf and os.path.exists(os.path.join(ROOT, "..", lf)):
        with open(os.path.join(ROOT, "..", lf), errors="replace") as f:
            tail = [snippet(l.rstrip("\n")) for l in f.readlines()[-25:]]
    loop = []
    lp = os.path.join(ROOT, "logs", "loop.log")
    if os.path.exists(lp):
        loop = open(lp, errors="replace").read().splitlines()[-12:]
    color = {"done": "#1a7f37", "running": "#0969da", "parked": "#cf222e", "retry": "#9a6700", "queued": "#57606a"}
    h = ['<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="20"><title>ULAMS Go port</title>',
         "<style>body{font:14px system-ui;margin:24px;max-width:1100px}table{border-collapse:collapse}td,th{padding:3px 12px;text-align:left;border-bottom:1px solid #ddd}pre{background:#f6f8fa;padding:12px;overflow:auto;font-size:12px;white-space:pre-wrap}</style>",
         "<h1>ULAMS Go port</h1>",
         "<p><b>Now:</b> %s<br><b>Tasks done:</b> %d of %d, <b>parked:</b> %d<br><b>Inventories done:</b> %d of %d, <b>parked:</b> %d<br>Updated %s</p>" % (
             html.escape(current), tdone, len(trows), tparked, done, len(pkgs), parked, time.strftime("%Y-%m-%d %H:%M:%S")),
         "<h2>Current task log</h2><pre>%s</pre>" % html.escape("\n".join(tail) or "no log yet"),
         "<h2>Loop log</h2><pre>%s</pre>" % html.escape("\n".join(loop) or "empty"),
         "<h2>Tasks</h2><table><tr><th>Task<th>State<th>Attempts<th>Note</tr>"]
    for p, state, att, dur in trows:
        h.append('<tr><td>%s<td style="color:%s"><b>%s</b><td>%s<td>%s</tr>' % (html.escape(p), color[state], state, att or "", dur))
    h.append("</table><h2>Inventories</h2><table><tr><th>Package<th>State<th>Attempts<th></tr>")
    for p, state, att, dur in rows:
        h.append('<tr><td>%s<td style="color:%s"><b>%s</b><td>%s<td>%s</tr>' % (html.escape(p), color[state], state, att or "", dur))
    h.append("</table>")
    os.makedirs(os.path.join(ROOT, "www"), exist_ok=True)
    tmp = os.path.join(ROOT, "www", "index.html.tmp")
    open(tmp, "w").write("\n".join(h))
    os.replace(tmp, os.path.join(ROOT, "www", "index.html"))


if __name__ == "__main__":
    main()
