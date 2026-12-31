(function () {
  var site = window.SITE || {};
  var name = (site.name || "").trim();
  var email = (site.publicEmail || "").trim();
  var inbox = (site.inbox || "").trim();
  var formKey = (site.formKey || "").trim();
  document.documentElement.classList.add("js");

  if (name) {
    document.querySelectorAll("[data-name]").forEach(function (el) { el.textContent = name; });
    document.title = "Website fixes for US remodelers | " + name;
  }
  if (email) {
    var link = document.querySelector("[data-email]");
    link.textContent = email;
    link.href = "mailto:" + email;
    document.getElementById("direct").hidden = false;
  }
  document.getElementById("setup").hidden = Boolean(inbox || formKey);

  // Social links: show only the ones set in settings.js.
  var links = [["Facebook", site.facebook], ["Instagram", site.instagram], ["LinkedIn", site.linkedin]]
    .filter(function (l) { return /^https:\/\//i.test((l[1] || "").trim()); });
  document.querySelectorAll("[data-social]").forEach(function (box) {
    links.forEach(function (l, i) {
      if (i) box.append(i === links.length - 1 ? " and " : ", ");
      var a = document.createElement("a");
      a.href = l[1].trim();
      a.textContent = l[0];
      box.append(a);
    });
    box.parentNode.hidden = !links.length;
  });

  // Sample page: peel off tape to show each fix.
  var spots = Array.from(document.querySelectorAll(".spot"));
  var msg = document.getElementById("demo-msg");
  var all = document.getElementById("demo-all");
  var words = ["No", "One", "Two", "Three", "Four", "Five"];

  function left() { return spots.filter(function (s) { return !s.classList.contains("fixed"); }); }
  function setFixed(spot, on) {
    spot.classList.toggle("fixed", on);
    spot.querySelector(".was").setAttribute("aria-hidden", on);
    spot.querySelector(".now").setAttribute("aria-hidden", !on);
  }
  function label() { all.textContent = left().length ? "Fix everything" : "Put the tape back"; }

  spots.forEach(function (spot) {
    var tape = spot.querySelector(".tape");
    tape.setAttribute("aria-label", "Fix this: " + tape.textContent);
    setFixed(spot, false);
    tape.addEventListener("click", function () {
      var hadFocus = tape.matches(":focus-visible");
      setFixed(spot, true);
      var rest = left();
      msg.textContent = spot.dataset.fix + (rest.length ? "" : " That was the last piece.");
      label();
      if (hadFocus) (rest.length ? rest[0].querySelector(".tape") : all).focus();
    });
  });
  all.addEventListener("click", function () {
    var fix = left().length > 0;
    spots.forEach(function (s) { setFixed(s, fix); });
    msg.textContent = fix
      ? "All fixed. Now a homeowner can see the price range, the reviews and how to ask."
      : words[spots.length] + " pieces of tape on this one.";
    label();
  });

  // Contact form.
  var form = document.getElementById("form");
  var out = document.getElementById("form-msg");
  var hints = {
    name: "Add your name.",
    email: "Add an email address I can reply to, like you@yourcompany.com.",
    website: "Add your website address, like yourcompany.com."
  };
  form.addEventListener("input", function (e) { e.target.removeAttribute("aria-invalid"); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = Array.from(form.elements).filter(function (f) {
      var wrong = f.name && (!f.checkValidity() || (f.required && !f.value.trim()));
      if (wrong) f.setAttribute("aria-invalid", "true");
      return wrong;
    });
    if (bad.length) {
      out.textContent = bad.map(function (f) { return hints[f.name]; }).join(" ");
      bad[0].focus();
      return;
    }
    if (!inbox && !formKey) {
      out.textContent = "This form isn't connected yet. The site owner needs to add an email address in settings.js.";
      return;
    }
    if (location.protocol === "file:") {
      out.textContent = "The form only sends once the site is online. It can't send from a file on your computer.";
      return;
    }
    var data = Object.fromEntries(new FormData(form));
    var trap = data._honey;
    delete data._honey;
    var btn = form.querySelector("button");
    btn.disabled = true;
    out.textContent = "Sending…";
    deliver(data, trap)
      .then(function (res) {
        // Both services can report a failure with a normal status, so check the field.
        if (String(res.success) === "true") {
          form.reset();
          out.textContent = "Sent. You'll hear from me within two working days.";
        } else {
          throw new Error(res.message);
        }
      })
      .catch(function () { offerEmail(data); })
      .finally(function () { btn.disabled = false; });
  });

  // Web3Forms when formKey is set, otherwise FormSubmit. Gives up after 15 seconds.
  function deliver(data, trap) {
    var subject = "Website inquiry: " + data.website;
    var url = formKey ? "https://api.web3forms.com/submit" : "https://formsubmit.co/ajax/" + encodeURI(inbox);
    var extra = formKey
      ? { access_key: formKey, subject: subject, from_name: (name || "Website") + " contact form" }
      : { _subject: subject, _template: "table", _honey: trap };
    if (formKey && trap) return Promise.reject(new Error("spam trap"));
    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, 15000);
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.assign({}, data, extra)),
      signal: stop.signal
    })
      .then(function (r) { return r.json(); })
      .finally(function () { clearTimeout(timer); });
  }

  // If delivery fails, keep what was typed and offer it as a ready-written email.
  function offerEmail(data) {
    if (!email) {
      out.textContent = "That didn't send. Try again in a few minutes.";
      return;
    }
    var body = "Website: " + data.website + "\n\n" + (data.message ? data.message + "\n\n" : "") + data.name + "\n" + data.email;
    var link = document.createElement("a");
    link.href = "mailto:" + email + "?subject=" + encodeURIComponent("Website inquiry: " + data.website) + "&body=" + encodeURIComponent(body);
    link.textContent = "Send it by email instead";
    out.textContent = "The form couldn't send that. ";
    out.append(link, ", with your message already filled in, or write to " + email + ".");
  }
})();
