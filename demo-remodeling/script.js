(function () {
  function $(s, root) { return (root || document).querySelector(s); }
  function $$(s, root) { return Array.from((root || document).querySelectorAll(s)); }

  // Sample prices. A real company would replace these with its own.
  // low and high are in thousands of dollars.
  var PRICES = {
    kitchen: {
      refresh: { low: 18, high: 30, time: "3 to 4 weeks", work: "New counters, backsplash, paint, and cabinet doors. Everything stays where it is." },
      full: { low: 45, high: 80, time: "7 to 10 weeks", work: "New cabinets, counters, floor, lighting, and appliances in the same layout." },
      layout: { low: 85, high: 140, time: "12 to 16 weeks", work: "Walls, plumbing, or gas lines move. Includes drawings and permits." }
    },
    bathroom: {
      refresh: { low: 9, high: 15, time: "about 2 weeks", work: "New vanity, toilet, fixtures, and paint. The tub and tile stay." },
      full: { low: 24, high: 42, time: "4 to 6 weeks", work: "New tile, shower or tub, vanity, floor, and lighting in the same layout." },
      layout: { low: 45, high: 70, time: "7 to 9 weeks", work: "The shower, toilet, or a wall moves. Includes drawings and permits." }
    }
  };
  var SCOPES = { refresh: "Refresh", full: "Full remodel", layout: "New layout" };

  // Design notes, for showing the demo to a business owner.
  var noteBtn = $("#notes");
  noteBtn.hidden = false;
  noteBtn.addEventListener("click", function () {
    var on = document.documentElement.classList.toggle("notes-on");
    noteBtn.setAttribute("aria-pressed", on);
    noteBtn.textContent = on ? "Hide design notes" : "Show design notes";
  });

  // Price picker (homepage only).
  var picker = $("#picker");
  if (picker) {
    var update = function () {
      var room = $("[name=room]:checked", picker).value;
      var scope = $("[name=scope]:checked", picker).value;
      var p = PRICES[room][scope];
      $("#q-title").textContent = SCOPES[scope] + (room === "kitchen" ? ", kitchen" : ", bathroom");
      $("#q-range").textContent = "$" + p.low + ",000 to $" + p.high + ",000";
      $("#q-track").style.setProperty("--a", p.low / 1.5 + "%");
      $("#q-track").style.setProperty("--b", p.high / 1.5 + "%");
      $("#q-time").textContent = p.time;
      $("#q-work").textContent = p.work;
    };
    picker.addEventListener("change", update);
    update();
    // Carry the choice into the form so nobody has to enter it twice.
    $("#q-ask").addEventListener("click", function () {
      var room = $("[name=room]:checked", picker).value;
      var scope = $("[name=scope]:checked", picker).value;
      $("#form [name=project][value=" + room + "]").checked = true;
      $("#f-scope").value = scope;
    });
  }

  // Estimate form. This demo sends nothing: it shows what the business would receive.
  var form = $("#form");
  function digits(v) { return v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""); }
  var checks = {
    name: function (v) { return v.trim() ? "" : "Add your name so we know who to ask for."; },
    phone: function (v) { return digits(v).length === 10 ? "" : "Add a 10-digit phone number, like 214 555 0142."; },
    zip: function (v) { return /^\d{5}$/.test(v.trim()) ? "" : "Add your 5-digit ZIP code, like 75206."; }
  };
  function check(name) {
    var el = form.elements[name], text = checks[name](el.value);
    $("#e-" + name).textContent = text;
    if (text) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
    return !text;
  }
  Object.keys(checks).forEach(function (n) {
    form.elements[n].addEventListener("input", function () {
      if (this.hasAttribute("aria-invalid")) check(n);
    });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = Object.keys(checks).filter(function (n) { return !check(n); });
    if (bad.length) { form.elements[bad[0]].focus(); return; }

    var d = digits(form.elements.phone.value);
    var scope = form.elements.scope, project = $("[name=project]:checked", form);
    var rows = [
      ["Name", form.elements.name.value.trim()],
      ["Phone", "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6)],
      ["ZIP code", form.elements.zip.value.trim()],
      ["Project", project ? project.dataset.label : "Kitchen"],
      ["Size of job", scope.options[scope.selectedIndex].text],
      ["Page", form.dataset.page]
    ];
    var list = $("#lead");
    list.textContent = "";
    rows.forEach(function (r) {
      var dt = document.createElement("dt"), dd = document.createElement("dd");
      dt.textContent = r[0]; dd.textContent = r[1];
      list.append(dt, dd);
    });
    form.hidden = true;
    $("#done").hidden = false;
    $("#done h2").focus({ preventScroll: true });
    $("#ask-card").scrollIntoView({ block: "nearest" });
    var bar = $(".sticky");
    if (bar) bar.remove();
  });
  $("#again").addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    $("#done").hidden = true;
    form.elements.name.focus();
  });

  // Phone-size button on the landing page: shows once the form is off screen.
  var sticky = $(".sticky");
  if (sticky && "IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      sticky.classList.toggle("show", !entries[0].isIntersecting);
    });
    seen.observe($("#ask-card"));
  }
})();
