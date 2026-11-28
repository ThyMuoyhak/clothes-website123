/* ==========================================================================
   BlueThread — garment artwork
   Draws lightweight, fully local SVG product illustrations so the store never
   depends on external image hosts.
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  function hexToRgb(hex) {
    var value = hex.replace("#", "");
    if (value.length === 3) {
      value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];
    }
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16)
    };
  }

  function toHex(number) {
    var part = Math.max(0, Math.min(255, Math.round(number))).toString(16);
    return part.length === 1 ? "0" + part : part;
  }

  function mix(from, to, amount) {
    var a = hexToRgb(from);
    var b = hexToRgb(to);
    return (
      "#" +
      toHex(a.r + (b.r - a.r) * amount) +
      toHex(a.g + (b.g - a.g) * amount) +
      toHex(a.b + (b.b - a.b) * amount)
    );
  }

  function shade(hex, amount) {
    return mix(hex, "#0f172a", amount === undefined ? 0.24 : amount);
  }

  function tint(hex, amount) {
    return mix(hex, "#ffffff", amount);
  }

  /* Each shape returns garment markup drawn inside a 400 x 500 canvas. */
  var SHAPES = {
    tee: function (c, s) {
      return (
        '<path d="M138 112 L100 126 L62 218 L124 246 L136 208 L136 402 Q200 420 264 402 L264 208 L276 246 L338 218 L300 126 L262 112 Q232 146 200 146 Q168 146 138 112 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M146 118 Q200 160 254 118" fill="none" stroke="' + s + '" stroke-width="7" stroke-linecap="round" opacity=".32"/>' +
        '<path d="M136 208 L136 402 M264 208 L264 402" stroke="' + s + '" stroke-width="2" opacity=".16"/>' +
        '<path d="M124 246 L136 208 M276 246 L264 208" stroke="' + s + '" stroke-width="2" opacity=".16"/>'
      );
    },
    hoodie: function (c, s) {
      return (
        '<path d="M152 120 Q200 90 248 120 Q262 156 200 178 Q138 156 152 120 Z" fill="' + s + '" opacity=".5"/>' +
        '<path d="M140 128 L100 142 L70 300 L122 316 L136 252 L136 402 Q200 420 264 402 L264 252 L278 316 L330 300 L300 142 L260 128 Q230 152 200 152 Q170 152 140 128 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M156 288 H244 L238 352 H162 Z" fill="' + s + '" opacity=".14" stroke="' + s + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M186 160 V206 M214 160 V198" stroke="' + s + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="186" cy="210" r="5" fill="' + s + '"/><circle cx="214" cy="202" r="5" fill="' + s + '"/>' +
        '<path d="M122 316 L136 252 M278 316 L264 252" stroke="' + s + '" stroke-width="2" opacity=".18"/>'
      );
    },
    jacket: function (c, s) {
      return (
        '<path d="M140 118 L102 132 L74 252 L124 268 L136 226 L136 404 L196 414 L196 152 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M260 118 L298 132 L326 252 L276 268 L264 226 L264 404 L204 414 L204 152 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M140 118 L196 152 L204 152 L260 118 L244 104 L200 134 L156 104 Z" fill="' + s + '" opacity=".42"/>' +
        '<path d="M200 152 V412" stroke="' + s + '" stroke-width="3"/>' +
        '<circle cx="200" cy="204" r="3.4" fill="' + s + '"/><circle cx="200" cy="248" r="3.4" fill="' + s + '"/><circle cx="200" cy="292" r="3.4" fill="' + s + '"/><circle cx="200" cy="336" r="3.4" fill="' + s + '"/>' +
        '<rect x="148" y="296" width="40" height="34" rx="4" fill="none" stroke="' + s + '" stroke-width="2" opacity=".45"/>' +
        '<rect x="212" y="296" width="40" height="34" rx="4" fill="none" stroke="' + s + '" stroke-width="2" opacity=".45"/>' +
        '<path d="M124 268 L136 226 M276 268 L264 226" stroke="' + s + '" stroke-width="2" opacity=".18"/>'
      );
    },
    shirt: function (c, s) {
      return (
        '<path d="M150 114 L112 128 L78 244 L126 262 L138 222 L138 400 Q200 414 262 400 L262 222 L274 262 L322 244 L288 128 L250 114 L200 154 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M170 116 L200 154 L178 176 Z" fill="' + s + '" opacity=".42"/>' +
        '<path d="M230 116 L200 154 L222 176 Z" fill="' + s + '" opacity=".42"/>' +
        '<path d="M200 154 V400" stroke="' + s + '" stroke-width="2" opacity=".32"/>' +
        '<circle cx="200" cy="196" r="3.2" fill="' + s + '"/><circle cx="200" cy="240" r="3.2" fill="' + s + '"/><circle cx="200" cy="284" r="3.2" fill="' + s + '"/><circle cx="200" cy="328" r="3.2" fill="' + s + '"/><circle cx="200" cy="372" r="3.2" fill="' + s + '"/>' +
        '<rect x="152" y="222" width="30" height="26" rx="3" fill="none" stroke="' + s + '" stroke-width="2" opacity=".32"/>'
      );
    },
    sweater: function (c, s) {
      return (
        '<path d="M144 116 L104 132 L74 296 L126 312 L138 252 L138 398 Q200 416 262 398 L262 252 L274 312 L326 296 L296 132 L256 116 Q228 148 200 148 Q172 148 144 116 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M162 118 Q200 154 238 118" fill="none" stroke="' + s + '" stroke-width="8" stroke-linecap="round" opacity=".28"/>' +
        '<path d="M138 380 Q200 396 262 380 L262 400 Q200 418 138 400 Z" fill="' + s + '" opacity=".16"/>' +
        '<path d="M126 312 L138 252 M274 312 L262 252" stroke="' + s + '" stroke-width="10" stroke-linecap="round" opacity=".16"/>' +
        '<path d="M168 200 V360 M200 190 V370 M232 200 V360" stroke="' + s + '" stroke-width="2" opacity=".12" stroke-dasharray="6 9"/>'
      );
    },
    dress: function (c, s) {
      return (
        '<path d="M154 108 Q200 140 246 108 L260 148 L244 214 L262 252 L300 408 Q200 438 100 408 L138 252 L156 214 L140 148 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M160 114 Q200 152 240 114" fill="none" stroke="' + s + '" stroke-width="7" stroke-linecap="round" opacity=".3"/>' +
        '<path d="M138 252 Q200 266 262 252" fill="none" stroke="' + s + '" stroke-width="2.5" opacity=".32"/>' +
        '<path d="M200 268 V430" stroke="' + s + '" stroke-width="2" opacity=".12"/>' +
        '<path d="M154 214 L200 236 L246 214" fill="none" stroke="' + s + '" stroke-width="2" opacity=".16"/>'
      );
    },
    jeans: function (c, s) {
      return (
        '<path d="M132 108 H268 L274 200 L262 414 H206 L200 246 L194 414 H138 L126 200 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="132" y="108" width="136" height="30" rx="4" fill="' + s + '" opacity=".2"/>' +
        '<path d="M200 138 V246" stroke="' + s + '" stroke-width="2" opacity=".35"/>' +
        '<path d="M152 170 q22 10 6 30 M248 170 q-22 10 -6 30" fill="none" stroke="' + s + '" stroke-width="2" opacity=".32"/>' +
        '<path d="M160 138 V158 M240 138 V158" stroke="' + s + '" stroke-width="4" opacity=".3"/>' +
        '<circle cx="200" cy="123" r="4" fill="' + s + '" opacity=".7"/>'
      );
    },
    polo: function (c, s) {
      return (
        '<path d="M138 112 L100 126 L62 218 L124 246 L136 208 L136 402 Q200 420 264 402 L264 208 L276 246 L338 218 L300 126 L262 112 Q232 146 200 146 Q168 146 138 112 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M168 114 L200 158 L232 114 L200 142 Z" fill="' + s + '" opacity=".45"/>' +
        '<path d="M200 158 V216" stroke="' + s + '" stroke-width="3"/>' +
        '<circle cx="200" cy="176" r="3" fill="' + s + '"/><circle cx="200" cy="198" r="3" fill="' + s + '"/>' +
        '<path d="M136 208 L136 402 M264 208 L264 402" stroke="' + s + '" stroke-width="2" opacity=".14"/>'
      );
    },
    cap: function (c, s) {
      return (
        '<path d="M112 300 Q108 190 200 186 Q292 190 288 300 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M96 300 Q200 286 304 300 Q298 332 200 334 Q102 332 96 300 Z" fill="' + s + '" opacity=".55"/>' +
        '<circle cx="200" cy="198" r="8" fill="' + s + '" opacity=".5"/>' +
        '<path d="M200 204 V300 M150 216 Q160 258 158 300 M250 216 Q240 258 242 300" fill="none" stroke="' + s + '" stroke-width="2" opacity=".22"/>' +
        '<path d="M112 300 H288" stroke="' + s + '" stroke-width="2" opacity=".25"/>'
      );
    },
    tote: function (c, s) {
      return (
        '<path d="M126 210 H274 L262 412 H138 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M166 210 V186 Q166 148 200 148 Q234 148 234 186 V210" fill="none" stroke="' + s + '" stroke-width="9" stroke-linecap="round"/>' +
        '<rect x="166" y="288" width="68" height="42" rx="6" fill="#ffffff" opacity=".55"/>' +
        '<path d="M183 309 H217" stroke="' + s + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M156 228 H244" stroke="' + s + '" stroke-width="2" opacity=".22"/>'
      );
    },
    shorts: function (c, s) {
      return (
        '<path d="M136 168 H264 L270 214 L258 366 H208 L200 236 L192 366 H142 L130 214 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="136" y="150" width="128" height="28" rx="4" fill="' + s + '" opacity=".2"/>' +
        '<path d="M200 178 V236" stroke="' + s + '" stroke-width="2" opacity=".35"/>' +
        '<path d="M156 200 H186 M214 200 H244" stroke="' + s + '" stroke-width="2" opacity=".28"/>' +
        '<circle cx="200" cy="164" r="4" fill="' + s + '" opacity=".6"/>'
      );
    },
    blazer: function (c, s) {
      return (
        '<path d="M142 116 L104 132 L78 300 L128 316 L140 254 L140 418 L196 428 L196 160 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M258 116 L296 132 L322 300 L272 316 L260 254 L260 418 L204 428 L204 160 Z" fill="' + c + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M142 116 L196 160 L204 160 L258 116 L238 104 L200 148 L162 104 Z" fill="' + s + '" opacity=".4"/>' +
        '<path d="M196 160 L204 160 L200 188 Z" fill="' + s + '" opacity=".28"/>' +
        '<circle cx="200" cy="232" r="4" fill="' + s + '"/><circle cx="200" cy="274" r="4" fill="' + s + '"/>' +
        '<rect x="222" y="206" width="26" height="30" rx="3" fill="none" stroke="' + s + '" stroke-width="2" opacity=".38"/>' +
        '<path d="M260 384 H208" stroke="' + s + '" stroke-width="2" opacity=".28"/>'
      );
    }
  };

  /**
   * Render a garment illustration.
   * @param {string} type  shape key
   * @param {string} color garment colour in hex
   * @param {string} bg    background tint in hex
   * @returns {string} SVG markup
   */
  function render(type, color, bg) {
    var shape = SHAPES[type] || SHAPES.tee;
    var base = color || "#93C5FD";
    var back = bg || "#EAF1FB";
    var dark = shade(base, 0.26);

    return (
      '<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false">' +
      '<rect width="400" height="500" fill="' + tint(back, 0.4) + '"/>' +
      '<circle cx="200" cy="238" r="152" fill="#ffffff" opacity=".5"/>' +
      '<circle cx="326" cy="86" r="58" fill="#ffffff" opacity=".32"/>' +
      '<circle cx="64" cy="410" r="40" fill="' + dark + '" opacity=".06"/>' +
      '<ellipse cx="200" cy="432" rx="118" ry="13" fill="#0f172a" opacity=".08"/>' +
      shape(base, dark) +
      '<text x="28" y="470" font-family="Inter, Arial, sans-serif" font-size="10" font-weight="600" letter-spacing="3.4" fill="' + dark + '" opacity=".38">BLUETHREAD</text>' +
      "</svg>"
    );
  }

  function escapeAttr(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /**
   * Product photo with a local SVG fallback.
   * Drop assets/image/<product-id>.jpg into the project; until that file is
   * available the browser fires onerror and the illustration is drawn instead.
   * @param {object} options src, alt, art, color, bg, className, loading
   * @returns {string} image markup
   */
  function photo(options) {
    var opts = options || {};
    return (
      '<span class="photo-frame" data-photo-frame>' +
      '<img src="' + escapeAttr(opts.src) + '" alt="' + escapeAttr(opts.alt) + '"' +
      ' loading="' + escapeAttr(opts.loading || "lazy") + '" decoding="async"' +
      ' class="' + escapeAttr(opts.className || "") + '"' +
      " data-photo" +
      ' data-fallback-art="' + escapeAttr(opts.art) + '"' +
      ' data-fallback-color="' + escapeAttr(opts.color) + '"' +
      ' data-fallback-bg="' + escapeAttr(opts.bg) + '"' +
      ' onerror="App.Artwork.fallback(this)">' +
      "</span>"
    );
  }

  /** Swap a missing photo for the generated illustration. */
  function fallback(img) {
    var frame = img && img.parentNode;
    if (!frame) {
      return;
    }
    frame.innerHTML = render(
      img.getAttribute("data-fallback-art") || "tee",
      img.getAttribute("data-fallback-color") || "#93C5FD",
      img.getAttribute("data-fallback-bg") || "#EAF1FB"
    );
    if (frame.hasAttribute("data-photo-frame")) {
      frame.removeAttribute("data-photo-frame");
      frame.classList.add("art");
    }
  }

  App.Artwork = {
    render: render,
    photo: photo,
    fallback: fallback,
    types: Object.keys(SHAPES),
    shade: shade,
    tint: tint
  };
})();
