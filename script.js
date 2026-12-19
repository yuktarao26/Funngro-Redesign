/* Funngro Redesign - vanilla JavaScript (no libraries) */
(function () {
  "use strict";

  // 1. Mobile hamburger menu
  var toggle = document.querySelector(".toggle");
  var menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { menu.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  // 2. Header border on scroll
  var header = document.querySelector("header");
  window.addEventListener("scroll", function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }, { passive: true });

  // 3. FAQ accordion (one open at a time)
  var questions = document.querySelectorAll(".faq-q");
  questions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wasOpen = btn.getAttribute("aria-expanded") === "true";
      questions.forEach(function (b) {
        b.setAttribute("aria-expanded", "false");
        b.nextElementSibling.style.maxHeight = null;
      });
      if (!wasOpen) {
        btn.setAttribute("aria-expanded", "true");
        var panel = btn.nextElementSibling;
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  // 4. Scroll reveal animation
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // 5. Footer year
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  // 6. DEMO enquiry form validation (nothing is sent anywhere)
  var form = document.getElementById("enquiry-form");
  if (form) {
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Please enter a valid email address."; },
      company: function (v) { return v.trim().length >= 2 ? "" : "Please enter your company name."; },
      category: function (v) { return v ? "" : "Please choose a project category."; },
      message: function (v) { return v.trim().length >= 20 ? "" : "Please describe your project (at least 20 characters)."; }
    };
    function check(field) {
      var msg = rules[field.name](field.value);
      field.classList.toggle("invalid", !!msg);
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      document.getElementById(field.id + "-err").textContent = msg;
      return !msg;
    }
    Object.keys(rules).forEach(function (n) {
      var f = form.elements[n];
      f.addEventListener("blur", function () { check(f); });
      f.addEventListener("input", function () { if (f.classList.contains("invalid")) check(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, first = null;
      Object.keys(rules).forEach(function (n) {
        var f = form.elements[n];
        if (!check(f)) { ok = false; if (!first) first = f; }
      });
      var box = document.getElementById("form-success");
      if (!ok) { box.style.display = "none"; first.focus(); return; }
      box.style.display = "block";
      box.textContent = "Demo only: your details passed validation, but nothing was sent. This portfolio project has no backend.";
      form.reset();
    });
  }
})();
