/* Click a link to a .py file and the code opens in a popup on the page, with Python colours and
   line numbers, instead of the browser downloading the file (GitHub Pages sends .py files as a download).
   Works on every page, also with instant navigation, because the click is caught on the document. */
(function () {
  var dialog, title, code, ghLink;

  var KEYWORDS = "and as assert async await break class continue def del elif else except finally for from " +
                 "global if import in is lambda nonlocal not or pass raise return try while with yield";
  var CONSTANTS = "True False None self cls";
  var BUILTINS = "print len range int str float list dict set tuple open input type isinstance enumerate zip " +
                 "map filter sum min max abs sorted reversed super object bool bytes round format repr id " +
                 "any all iter next getattr setattr hasattr Exception ValueError KeyError";
  var kw = set(KEYWORDS), cons = set(CONSTANTS), blt = set(BUILTINS);
  function set(s) { var o = {}; s.split(" ").forEach(function (w) { o[w] = 1; }); return o; }

  // One pattern for everything: comment | triple quote string | string | decorator | number | word
  var TOKEN = new RegExp(
    "(#[^\\n]*)" +                                                              // 1 comment
    "|([rbfuRBFU]{0,2}(?:\"\"\"[\\s\\S]*?\"\"\"|'''[\\s\\S]*?'''))" +            // 2 triple quoted string
    "|([rbfuRBFU]{0,2}(?:\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'))" + // 3 string
    "|(@[A-Za-z_][\\w.]*)" +                                                    // 4 decorator
    "|(\\b(?:0[xX][0-9a-fA-F]+|\\d+\\.?\\d*(?:[eE][+-]?\\d+)?)\\b)" +            // 5 number
    "|([A-Za-z_]\\w*)", "g");                                                   // 6 word

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  // A token can run over several lines (triple quotes), so each line gets its own span
  function span(cls, text) {
    return text.split("\n").map(function (part) {
      return part ? '<span class="' + cls + '">' + esc(part) + "</span>" : "";
    }).join("\n");
  }

  function highlight(src) {
    var out = "", last = 0, prev = "", m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src))) {
      out += esc(src.slice(last, m.index));
      last = TOKEN.lastIndex;
      var t = m[0];
      if (m[1]) out += span("py-c", t);
      else if (m[2] || m[3]) out += span("py-s", t);
      else if (m[4]) out += span("py-d", t);
      else if (m[5]) out += span("py-n", t);
      else {
        var cls = "";
        if (prev === "def") cls = "py-f";
        else if (prev === "class") cls = "py-t";
        else if (kw[t]) cls = "py-k";
        else if (cons[t]) cls = "py-v";
        else if (blt[t]) cls = "py-b";
        else if (src.charAt(last) === "(") cls = "py-f";
        out += cls ? span(cls, t) : esc(t);
        prev = t;
        continue;
      }
      prev = "";
    }
    out += esc(src.slice(last));
    return out.split("\n").map(function (l) { return '<span class="py-line">' + l + "</span>"; }).join("\n");
  }

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "code-popup";
    dialog.innerHTML =
      '<div class="code-popup__bar">' +
      '<strong class="code-popup__title"></strong>' +
      '<span class="code-popup__buttons">' +
      '<button type="button" data-act="copy">Copy</button>' +
      '<a data-act="github" target="_blank" rel="noopener">GitHub</a>' +
      '<button type="button" data-act="close">Close</button>' +
      "</span></div>" +
      '<pre class="code-popup__code"><code></code></pre>';
    document.body.appendChild(dialog);
    title = dialog.querySelector(".code-popup__title");
    code = dialog.querySelector("code");
    ghLink = dialog.querySelector('[data-act="github"]');

    dialog.addEventListener("click", function (e) {
      var act = e.target.getAttribute && e.target.getAttribute("data-act");
      if (act === "close" || e.target === dialog) dialog.close();   // Close button, or a click outside the box
      if (act === "copy") {
        navigator.clipboard.writeText(code.textContent);
        e.target.textContent = "Copied";
        setTimeout(function () { e.target.textContent = "Copy"; }, 1200);
      }
    });
  }

  // Link to the same file on GitHub: the repo link from the header + the file's path on the site
  function githubUrl(url) {
    var repo = document.querySelector("a.md-source");
    if (!repo) return null;
    var siteRoot = location.pathname.split("/").slice(0, 2).join("/") + "/";   // like /Python/
    var path = decodeURIComponent(url.pathname);
    return repo.href.replace(/\/$/, "") + "/blob/main/" + path.replace(siteRoot, "");
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.py$/i.test(url.pathname)) return;

    e.preventDefault();
    if (!dialog) build();
    title.textContent = decodeURIComponent(url.pathname.split("/").pop());
    code.textContent = "Loading...";
    var gh = githubUrl(url);
    if (gh) { ghLink.href = gh; ghLink.hidden = false; } else { ghLink.hidden = true; }
    dialog.showModal();
    fetch(url.href)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) {
        code.innerHTML = highlight(t.replace(/\r\n?/g, "\n").replace(/\n$/, ""));
        dialog.querySelector("pre").scrollTop = 0;
      })
      .catch(function () { code.textContent = "Could not load the file."; });
  });
})();
