// 1. Project Architecture Data for Animated Blueprint Modal
const BLUEPRINTS = {
  saas: {
    category: "01 // ENTERPRISE SAAS + AI",
    title: "Enterprise Multi-Tenant SaaS Platform",
    summary:
      "Architected end-to-end with React.js, .NET, Python, PostgreSQL, and Vector Databases to support isolated enterprise tenants with embedded natural-language AI intelligence.",
    nodes: [
      "React.js Multi-Tenant UI",
      ".NET Core API & RBAC",
      "Python AI Worker",
      "PostgreSQL + Vector DB"
    ],
    highlights: [
      "Strict tenant-level data isolation across relational tables and vector embedding namespaces.",
      "Embedded RAG assistant allowing business users to query operational KPIs in plain English.",
      "Modular REST APIs with role-based permissions, audit logging, and real-time analytics."
    ],
    tags: ["React.js", ".NET Core", "Python", "PostgreSQL", "Vector DB", "Multi-Tenant SaaS"]
  },
  agents: {
    category: "02 // GENERATIVE AI & AGENTS",
    title: "Autonomous AI Agents & RAG Knowledge Engine",
    summary:
      "Production LLM orchestration system combining semantic vector retrieval with multi-step tool-calling agents and hallucination guardrails.",
    nodes: [
      "Document Ingestion",
      "Vector Embeddings",
      "Hybrid Semantic Retriever",
      "LLM Agent + Tool Calling"
    ],
    highlights: [
      "Deterministic semantic chunking and hybrid vector search for high-accuracy context retrieval.",
      "Autonomous tool execution allowing agents to query databases, validate logic, and trigger actions.",
      "Source-grounded responses with confidence thresholds to minimize hallucinations."
    ],
    tags: ["LLMs", "RAG", "AI Agents", "Vector Databases", "Python", "Semantic Search"]
  },
  nifty: {
    category: "03 // QUANTITATIVE FINTECH",
    title: "Nifty Index Algorithmic Trading Bot",
    summary:
      "Automated market analysis and execution platform engineered for the Indian equity derivatives market (Nifty Index).",
    nodes: [
      "Live Market Feed",
      "Signal & Regime Filter",
      "Automated Risk Engine",
      "Broker Order Execution"
    ],
    highlights: [
      "Real-time market stream processing to detect high-probability setups and filter sideways chop.",
      "Automated position sizing, dynamic stop-loss tracking, and daily drawdown protection.",
      "Rule-based execution with complete trade telemetry."
    ],
    tags: ["Python", "Nifty Derivatives", "WebSockets", "Risk Engine", "Broker APIs"]
  },
  erp: {
    category: "04 // INDUSTRIAL ERP SUITE",
    title: "All-in-One Brick Factory ERP & P&L Platform",
    summary:
      "Comprehensive manufacturing operations software unifying workforce HRMS, salary calculation, raw materials, compliance, and real-time Profit & Loss statements.",
    nodes: [
      "HRMS & Attendance",
      "Automated Payroll Engine",
      "Raw Material & Kiln Stock",
      "Compliance & Live P&L"
    ],
    highlights: [
      "Unified 5 core factory departments into a single relational PostgreSQL source of truth.",
      "Automated wage & salary computation linked directly to shift attendance and production output.",
      "Real-time COGS, raw material consumption, statutory compliance alerts, and P&L reporting."
    ],
    tags: ["React.js", ".NET", "PostgreSQL", "HRMS & Payroll", "Inventory", "P&L Accounting"]
  }
};

// 2. Interactive AI Agent Knowledge Base (Live Hero Demo)
const AGENT_RESPONSES = {
  "why-hire":
    "🚀 Swapnil brings 4+ years of production experience and end-to-end ownership: he architects relational PostgreSQL schemas, builds .NET & Python backends, integrates grounded LLM/RAG agents, and ships polished React UIs—proven across SaaS, Fintech, and Industrial ERP.",
  "ai-stack":
    "🧠 Swapnil builds production RAG pipelines, custom chatbots, and tool-calling AI agents backed by Vector Databases—focusing on low-latency retrieval, clean chunking, and hallucination guardrails rather than fragile prompt wrappers.",
  "erp-system":
    "🏭 He engineered an all-in-one Brick Factory Management Suite covering HRMS, automated salary/payroll calculation, raw material tracking, statutory compliance, and real-time Profit & Loss (P&L) accounting.",
  "nifty-bot":
    "📈 His Nifty Index Bot ingests live market data, applies multi-factor signal & regime filters to avoid false breakouts, and automates risk-managed execution in Indian index derivatives."
};

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth scroll for all internal anchor links (#projects, #architecture, #journey, #contact)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        document.getElementById("navLinks")?.classList.remove("open");
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Ambient Cursor Spotlight + Card Radial Glow
  const cursorGlow = document.getElementById("cursorGlow");
  document.addEventListener("mousemove", (e) => {
    if (cursorGlow) {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 3D Tilt Effect on Flagship Bento Cards
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)";
    });
  });

  // Scroll Progress Bar
  const scrollProgress = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
  });

  // Typewriter Effect in Hero
  const phrases = [
    "Enterprise SaaS",
    "RAG & AI Agents",
    "Nifty Trading Bots",
    "Full-Stack ERPs"
  ];
  const typeEl = document.getElementById("typewriterText");
  let pIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function runTypewriter() {
    if (!typeEl) return;
    const current = phrases[pIdx];
    typeEl.textContent = current.substring(0, charIdx);

    if (!deleting && charIdx < current.length) {
      charIdx++;
      setTimeout(runTypewriter, 75);
    } else if (!deleting && charIdx === current.length) {
      deleting = true;
      setTimeout(runTypewriter, 1600);
    } else if (deleting && charIdx > 0) {
      charIdx--;
      setTimeout(runTypewriter, 42);
    } else {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      setTimeout(runTypewriter, 250);
    }
  }
  runTypewriter();

  // Scroll Reveal + Animated Counters
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.querySelectorAll(".counter").forEach((counter) => {
            if (counter.dataset.done) return;
            counter.dataset.done = "true";
            const target = +counter.dataset.target;
            let count = 0;
            const step = Math.max(1, Math.ceil(target / 35));
            const timer = setInterval(() => {
              count += step;
              if (count >= target) {
                counter.textContent = target;
                clearInterval(timer);
              } else {
                counter.textContent = count;
              }
            }, 30);
          });
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Interactive Hero RAG Agent Chat
  const chatFeed = document.getElementById("chatFeed");
  const aiChatForm = document.getElementById("aiChatForm");
  const aiUserInput = document.getElementById("aiUserInput");

  function streamBotReply(userText, key) {
    if (!chatFeed) return;
    const userDiv = document.createElement("div");
    userDiv.className = "chat-msg user";
    userDiv.textContent = userText;
    chatFeed.appendChild(userDiv);

    const botDiv = document.createElement("div");
    botDiv.className = "chat-msg bot";
    botDiv.innerHTML = `<div class="msg-tag">VECTOR SEARCH ➔ STREAMING RESPONSE</div><p></p>`;
    chatFeed.appendChild(botDiv);
    chatFeed.scrollTop = chatFeed.scrollHeight;

    const replyText =
      AGENT_RESPONSES[key] ||
      "✦ Swapnil specializes in React.js, .NET, Python, PostgreSQL, Vector Databases, LLM/RAG Agents, Nifty algorithmic trading, and full-cycle ERP systems. Click any project card below to inspect his architecture!";

    const p = botDiv.querySelector("p");
    let i = 0;
    const streamer = setInterval(() => {
      p.textContent += replyText.charAt(i);
      i++;
      chatFeed.scrollTop = chatFeed.scrollHeight;
      if (i >= replyText.length) clearInterval(streamer);
    }, 14);
  }

  document.querySelectorAll("#quickPrompts button").forEach((btn) => {
    btn.addEventListener("click", () => {
      streamBotReply(btn.textContent, btn.dataset.q);
    });
  });

  aiChatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = aiUserInput.value.trim();
    if (!q) return;
    aiUserInput.value = "";
    const lower = q.toLowerCase();
    let matchedKey = "";
    if (lower.includes("hire") || lower.includes("why")) matchedKey = "why-hire";
    else if (lower.includes("ai") || lower.includes("rag") || lower.includes("llm")) matchedKey = "ai-stack";
    else if (lower.includes("brick") || lower.includes("erp") || lower.includes("factory")) matchedKey = "erp-system";
    else if (lower.includes("nifty") || lower.includes("bot") || lower.includes("trad")) matchedKey = "nifty-bot";
    streamBotReply(q, matchedKey);
  });

  // Skill Matrix Filter Tabs
  document.querySelectorAll("#skillTabs .tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("#skillTabs .tab-btn").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.dataset.filter;
      document.querySelectorAll("#matrixGrid .matrix-card").forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Animated Blueprint Modal
  const modal = document.getElementById("archModal");
  const closeModalBtn = document.getElementById("closeModal");

  function openBlueprint(key) {
    const bp = BLUEPRINTS[key];
    if (!bp || !modal) return;
    document.getElementById("mCategory").textContent = bp.category;
    document.getElementById("mTitle").textContent = bp.title;
    document.getElementById("mSummary").textContent = bp.summary;

    const pipelineEl = document.getElementById("mPipeline");
    pipelineEl.innerHTML = bp.nodes
      .map(
        (node, idx) =>
          `<span class="p-node" style="animation-delay:${idx * 0.25}s">${node}</span>${
            idx < bp.nodes.length - 1 ? '<span class="p-arrow">➔</span>' : ""
          }`
      )
      .join("");

    document.getElementById("mHighlights").innerHTML = bp.highlights
      .map((h) => `<li>${h}</li>`)
      .join("");

    document.getElementById("mTags").innerHTML = bp.tags
      .map((t) => `<span>${t}</span>`)
      .join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  document.querySelectorAll(".inspect-btn, .bento-card").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.getAttribute("data-project");
      if (key) openBlueprint(key);
    });
  });

  closeModalBtn?.addEventListener("click", () => modal?.classList.remove("open"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal?.classList.remove("open");
  });

  // Mobile Menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileBtn?.addEventListener("click", () => navLinks?.classList.toggle("open"));

  // Live Contact Form Submission (Sends directly to swapnilakulwar97@gmail.com via Web3Forms)
  document.getElementById("contactForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const feedback = document.getElementById("formFeedback");
    const submitBtn = form.querySelector('button[type="submit"]');

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    if (!payload.access_key || payload.access_key === "YOUR_WEB3FORMS_ACCESS_KEY_HERE") {
      feedback.style.color = "#fbbf24";
      feedback.textContent = "⚠ Add your free Web3Forms access_key in index.html to activate live inbox delivery (or email swapnilakulwar97@gmail.com directly).";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    feedback.textContent = "";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.success) {
        feedback.style.color = "#10b981";
        feedback.textContent = `✓ Thank you, ${payload.name}! Your message has been sent directly to Swapnil's inbox.`;
        form.reset();
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err) {
      feedback.style.color = "#f87171";
      feedback.textContent = "⚠ Could not send via form. Please email swapnilakulwar97@gmail.com directly.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message →";
    }
  });

  // Interactive Luminous Sparkle & Neural Particle Network Canvas
  const canvas = document.getElementById("neuralCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height, particles;
    let trailSparks = [];
    const mouse = { x: null, y: null, radius: 220 };

    function initCanvas() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(95, Math.floor((width * height) / 11000));
      const palette = ["#ffffff", "#7dd3fc", "#38bdf8", "#a5b4fc", "#6ee7b7"];

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        baseR: Math.random() * 2.2 + 1.4,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.06 + 0.02,
        color: palette[Math.floor(Math.random() * palette.length)]
      }));
    }

    window.addEventListener("resize", initCanvas);

    const heroSection = canvas.closest(".hero") || canvas.parentElement;
    heroSection.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;

      for (let s = 0; s < 3; s++) {
        trailSparks.push({
          x: mouse.x + (Math.random() - 0.5) * 18,
          y: mouse.y + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 2.8,
          vy: (Math.random() - 0.5) * 2.8,
          r: Math.random() * 2.4 + 1,
          life: 1
        });
      }
    });

    heroSection.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);

      if (mouse.x !== null && mouse.y !== null) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240);
        grad.addColorStop(0, "rgba(125, 211, 252, 0.22)");
        grad.addColorStop(0.5, "rgba(129, 140, 248, 0.08)");
        grad.addColorStop(1, "rgba(6, 9, 19, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      particles.forEach((p, idx) => {
        p.twinklePhase += p.twinkleSpeed;
        const twinkle = 0.65 + 0.35 * Math.sin(p.twinklePhase);

        let boostGlow = 0;
        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius && dist > 0) {
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            p.vx += Math.cos(angle) * force * 0.55 - Math.sin(angle) * force * 0.18;
            p.vy += Math.sin(angle) * force * 0.55 + Math.cos(angle) * force * 0.18;
            boostGlow = force;
          }
        }

        p.vx *= 0.96;
        p.vy *= 0.96;

        if (Math.hypot(p.vx, p.vy) < 0.35) {
          p.vx += (Math.random() - 0.5) * 0.08;
          p.vy += (Math.random() - 0.5) * 0.08;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) { p.x = 0; p.vx *= -1; }
        if (p.x > width) { p.x = width; p.vx *= -1; }
        if (p.y < 0) { p.y = 0; p.vy *= -1; }
        if (p.y > height) { p.y = height; p.vy *= -1; }

        const radius = p.baseR * (0.85 + twinkle * 0.45 + boostGlow * 0.8);
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.shadowBlur = 14 + boostGlow * 20;
        ctx.shadowColor = "#7dd3fc";
        ctx.fillStyle = boostGlow > 0.25 ? "#ffffff" : p.color;
        ctx.globalAlpha = Math.min(1, 0.55 + twinkle * 0.45);
        ctx.fill();
        ctx.restore();

        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(125, 211, 252, ${0.38 * (1 - dist / 145)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (mDist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(224, 242, 254, ${0.72 * (1 - mDist / mouse.radius)})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }
      });

      trailSparks = trailSparks.filter((s) => s.life > 0.02);
      trailSparks.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.life *= 0.92;

        ctx.save();
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.shadowBlur = 16;
        ctx.shadowColor = "#38bdf8";
        ctx.fillStyle = `rgba(255, 255, 255, ${s.life})`;
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(animateCanvas);
    }

    initCanvas();
    animateCanvas();
  }
});