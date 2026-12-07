/* Biblioteca Lindey — modo de temporada (Navidad, Fiestas Patrias, etc.).
   Las fechas están en sitio.json → "temporadas" (formato MM-DD, se repiten cada año).
   Se decide con la fecha de Lima, así que se activa y se apaga solo sin volver a publicar.
   Para probar una temporada fuera de fecha: agrega ?temporada=navidad a la URL. */
(function () {
  "use strict";

  var raiz = document.body.getAttribute("data-raiz") || "";
  var EN = document.documentElement.lang === "en";

  function hoyLima() {
    try {
      var p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
      var m = "", d = "";
      p.forEach(function (x) { if (x.type === "month") m = x.value; if (x.type === "day") d = x.value; });
      return m + "-" + d;
    } catch (e) {
      var f = new Date();
      return ("0" + (f.getMonth() + 1)).slice(-2) + "-" + ("0" + f.getDate()).slice(-2);
    }
  }

  function dentro(hoy, desde, hasta) {
    // Rango que cruza el año (ej. 12-01 → 01-01) o rango normal.
    return desde <= hasta ? (hoy >= desde && hoy <= hasta) : (hoy >= desde || hoy <= hasta);
  }

  function elegir(lista) {
    var forzada = (location.search.match(/[?&]temporada=([a-z0-9-]+)/) || [])[1];
    var hoy = hoyLima();
    for (var i = 0; i < lista.length; i++) {
      var t = lista[i];
      if (forzada ? t.id === forzada : dentro(hoy, t.desde, t.hasta)) return t;
    }
    return null;
  }

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto) n.textContent = texto;
    return n;
  }

  function aplicar(t, whatsapp) {
    var txt = (EN ? t.en : t.es) || t.es;
    document.body.classList.add("temporada", "temporada-" + t.id);

    // Franja festiva debajo de la cabecera.
    var franja = el("div", "temporada__franja");
    franja.setAttribute("role", "note");
    var inner = el("div", "envoltura temporada__in");
    var adorno = el("span", "temporada__adorno");
    adorno.setAttribute("aria-hidden", "true");
    var cuerpo = el("p", "temporada__texto");
    cuerpo.appendChild(el("strong", "", txt.titulo + " "));
    cuerpo.appendChild(document.createTextNode(txt.texto));
    inner.appendChild(adorno);
    inner.appendChild(cuerpo);
    if (whatsapp && txt.boton) {
      var a = el("a", "temporada__boton", txt.boton);
      a.href = whatsapp + encodeURIComponent(EN ? "Hi Lindey, I need help with my course." : "Hola Lindey, necesito ayuda con mi curso.");
      a.rel = "noopener";
      inner.appendChild(a);
    }
    var cerrar = el("button", "temporada__cerrar", "×");
    cerrar.type = "button";
    cerrar.setAttribute("aria-label", EN ? "Close" : "Cerrar");
    cerrar.addEventListener("click", function () {
      franja.remove();
      try { sessionStorage.setItem("temporada-cerrada", t.id); } catch (e) { /* sin almacenamiento */ }
    });
    inner.appendChild(cerrar);
    franja.appendChild(inner);
    var cerrada = false;
    try { cerrada = sessionStorage.getItem("temporada-cerrada") === t.id; } catch (e) { /* sin almacenamiento */ }
    var cab = document.querySelector(".cabecera");
    if (!cerrada && cab) cab.insertAdjacentElement("afterend", franja);

    // Nieve suave (solo si la temporada lo pide y el usuario no prefiere menos movimiento).
    var menos = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (t.nieve && !menos) {
      var capa = el("div", "temporada__nieve");
      capa.setAttribute("aria-hidden", "true");
      var n = window.innerWidth < 700 ? 14 : 28;
      for (var i = 0; i < n; i++) {
        var c = el("span", "copo", Math.random() < 0.5 ? "❄" : "•");
        c.style.left = (Math.random() * 100).toFixed(2) + "%";
        c.style.fontSize = (8 + Math.random() * 12).toFixed(1) + "px";
        c.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
        c.style.animationDuration = (9 + Math.random() * 12).toFixed(1) + "s";
        c.style.animationDelay = (-Math.random() * 20).toFixed(1) + "s";
        capa.appendChild(c);
      }
      document.body.appendChild(capa);
    }
  }

  fetch(raiz + "temporadas.json", { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (datos) {
      if (!datos || !datos.temporadas) return;
      var t = elegir(datos.temporadas);
      if (t) aplicar(t, (datos.whatsapp || "").replace(/text=.*$/, "text="));
    })
    .catch(function () { /* sin temporada */ });
})();
