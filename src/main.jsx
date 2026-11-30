import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  t as tr,
  LANGS,
  LOCALE,
  savedLang,
  setLang,
  startTranslation,
} from "./i18n/index.js";
import {
  LayoutDashboard,
  MessageCircle,
  BookOpen,
  FileText,
  Smartphone,
  Settings,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  ArrowRight,
  Plus,
  Search,
  Bell,
  LogOut,
  Check,
  CheckCheck,
  Upload,
  Download,
  X,
  Send,
  FlaskConical,
  Leaf,
  Building2,
  Users,
  Activity,
  Clock,
  ShieldCheck,
  AlertCircle,
  Copy,
  Trash2,
  RefreshCw,
  Menu,
  Sparkles,
  Headphones,
  FileSpreadsheet,
  CheckCircle2,
  WifiOff,
  MoreHorizontal,
  Play,
  History,
  CalendarDays,
  Eye,
  EyeOff,
} from "lucide-react";
import "./styles.css";
const BRL = (v) =>
  new Intl.NumberFormat(LOCALE, { style: "currency", currency: "BRL" }).format(
    (v || 0) / 100,
  );
const count = (v) => new Intl.NumberFormat(LOCALE).format(v || 0);
const date = (v) =>
  new Date(v).toLocaleDateString(LOCALE, { day: "2-digit", month: "short" });
const time = (v) =>
  new Date(v).toLocaleTimeString(LOCALE, {
    hour: "2-digit",
    minute: "2-digit",
  });
let alertAudio;
function chime() {
  try {
    if (!alertAudio) return;
    const oscillator = alertAudio.createOscillator(),
      gain = alertAudio.createGain();
    oscillator.connect(gain);
    gain.connect(alertAudio.destination);
    oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.07, alertAudio.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      alertAudio.currentTime + 0.35,
    );
    oscillator.start();
    oscillator.stop(alertAudio.currentTime + 0.35);
  } catch {
    /* visual alert stays available */
  }
}
const statusNames = {
  BOT_ATIVO: "Bot atendendo",
  AGUARDANDO_ATENDENTE: "Esperando você",
  EM_ATENDIMENTO_HUMANO: "Você atendendo",
  ENCERRADA: "Encerrada",
  ENVIADO: "Enviado",
  ACEITO: "Aceito",
  VENDA_CONFIRMADA: "Venda confirmada",
  PERDIDO: "Perdido",
  CANCELADO: "Cancelado",
};
async function api(path, options = {}) {
  let r;
  try {
    r = await doFetch(path, options);
  } catch {
    // Network hiccup (e.g. the app went to the background to open WhatsApp).
    const e = Error("Sem conexão com o cAssistAI agora. Tentando de novo…");
    e.offline = true;
    throw e;
  }
  return readResponse(r);
}
function doFetch(path, options) {
  return fetch("/api" + path, {
    ...options,
    headers:
      options.body instanceof FormData
        ? options.headers
        : { "Content-Type": "application/json", ...options.headers },
    body:
      options.body && !(options.body instanceof FormData)
        ? JSON.stringify(options.body)
        : options.body,
  });
}
async function readResponse(r) {
  const data = await r.json();
  if (!r.ok) {
    const e = Error(data.error || "Ocorreu um erro.");
    e.details = data.errors;
    throw e;
  }
  return data;
}
function Brand({ large = false }) {
  return (
    <div className={"brand " + (large ? "large" : "")}>
      <img src="/cassis.png" alt="cAssistAI: cliente, assistente e você" />
      <span>
        cAssist<span className="brand-ai">AI</span>
      </span>
    </div>
  );
}
function Button({ children, icon: Icon, variant = "", ...props }) {
  return (
    <button className={"button " + variant} {...props}>
      {Icon && <Icon size={17} />}
      <span>{children}</span>
    </button>
  );
}
function Badge({ children, tone = "" }) {
  return <span className={"badge " + tone}>{children}</span>;
}
function Empty({ icon: Icon = MessageCircle, title, children, action }) {
  return (
    <div className="empty">
      <div className="empty-icon">
        <Icon size={28} />
      </div>
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  );
}
function Modal({ title, subtitle, children, onClose }) {
  const box = useRef();
  useEffect(() => {
    const before = document.activeElement;
    box.current?.querySelector("input,button")?.focus();
    const listener = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const items = [
          ...box.current.querySelectorAll(
            "button,input,select,textarea,a[href]",
          ),
        ].filter((el) => !el.disabled);
        if (e.shiftKey && document.activeElement === items[0]) {
          e.preventDefault();
          items.at(-1)?.focus();
        } else if (!e.shiftKey && document.activeElement === items.at(-1)) {
          e.preventDefault();
          items[0]?.focus();
        }
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
      before?.focus();
    };
  }, []);
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        ref={box}
      >
        <button
          className="icon-button modal-close"
          onClick={onClose}
          aria-label="Fechar"
        >
          <X size={20} />
        </button>
        <h2>{title}</h2>
        {subtitle && <p className="muted">{subtitle}</p>}
        {children}
      </section>
    </div>
  );
}
// Password field with the "eye" to show what is being typed.
function PasswordInput(props) {
  const [show, setShow] = useState(false);
  return (
    <span className="password-field">
      <input {...props} type={show ? "text" : "password"} />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? "Esconder senha" : "Mostrar senha"}
        title={show ? "Esconder senha" : "Mostrar senha"}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </span>
  );
}
function Auth({ session, onDone }) {
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api(session.needsSetup ? "/setup" : "/login", {
        method: "POST",
        body: Object.fromEntries(new FormData(e.target)),
      });
      onDone();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-layout">
      <section className="auth-story">
        <Brand large />
        <div>
          <h1>Atendimento no WhatsApp que aprende com você.</h1>
          <p>
            O assistente responde seus clientes, faz orçamentos e marca
            horários. Quando não sabe, pergunta para você.
          </p>
          <div className="auth-pills">
            <span>
              <MessageCircle size={16} /> Responde a qualquer hora
            </span>
            <span>
              <Sparkles size={16} /> Aprende pelo WhatsApp
            </span>
            <span>
              <Headphones size={16} /> Você assume quando quiser
            </span>
          </div>
        </div>
        <small>cAssistAI</small>
      </section>
      <section className="auth-form">
        <div className="auth-form-inner">
          <div className="leaf-box">
            <Leaf size={25} />
          </div>
          <h2>{session.needsSetup ? "Criar sua conta" : "Entrar"}</h2>
          <p className="muted">
            {session.needsSetup
              ? "Leva menos de um minuto."
              : "Use seu e-mail e senha."}
          </p>
          <form onSubmit={submit}>
            {session.needsSetup && (
              <>
                <label>
                  Seu nome
                  <input
                    name="name"
                    placeholder="Como podemos chamar você?"
                    required
                    autoComplete="name"
                  />
                </label>
                <label>
                  Nome do seu negócio
                  <input
                    name="business"
                    placeholder="Ex.: Padaria Pão Bom"
                    required
                    autoComplete="organization"
                  />
                </label>
                <label>
                  O que você faz
                  <input
                    name="segment"
                    placeholder="Ex.: padaria, manicure, comunicação visual"
                  />
                </label>
              </>
            )}
            <label>
              E-mail
              <input
                name="email"
                type="email"
                placeholder="voce@empresa.com.br"
                required
                autoComplete="username"
              />
            </label>
            <label>
              Senha
              <PasswordInput
                name="password"
                minLength={session.needsSetup ? 10 : undefined}
                placeholder={
                  session.needsSetup ? "Pelo menos 10 caracteres" : "Sua senha"
                }
                required
                autoComplete={
                  session.needsSetup ? "new-password" : "current-password"
                }
              />
            </label>
            {session.needsSetup && session.setupTokenRequired && (
              <label>
                Código de instalação
                <input name="setupToken" type="password" required />
              </label>
            )}
            {error && (
              <div className="error" role="alert">
                {error}
              </div>
            )}
            <Button type="submit" disabled={busy} icon={ArrowRight}>
              {busy
                ? "Um instante…"
                : session.needsSetup
                  ? "Criar minha central"
                  : "Entrar na central"}
            </Button>
          </form>
          <p className="auth-note">
            <ShieldCheck size={16} />
            {session.needsSetup
              ? "Depois é só conectar o WhatsApp. O assistente aprende com você."
              : "Seus dados permanecem separados por empresa."}
          </p>
        </div>
      </section>
    </div>
  );
}
// Five places, the same on the site and in the Android app.
const pages = [
  ["overview", "Início", LayoutDashboard],
  ["inbox", "Conversas", MessageCircle],
  ["teach", "Ensinar", Sparkles],
  ["agenda", "Agenda", CalendarDays],
  ["settings", "Ajustes", Settings],
];
// Old destinations now live inside the five pages (page, section).
const pageAliases = {
  knowledge: ["teach", "planilha"],
  assistant: ["teach", ""],
  quotes: ["inbox", "quotes"],
  numbers: ["settings", "whatsapp"],
  usage: ["settings", "empresa"],
};
// Storage can be blocked (private windows, strict settings); the app must still open.
const remembered = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* remembering the company is only a convenience */
    }
  },
};
function App() {
  const [session, setSession] = useState(null),
    [companies, setCompanies] = useState([]),
    [cid, setCid] = useState(remembered.get("company") || ""),
    [data, setData] = useState(null),
    [page, setPage] = useState("overview"),
    [section, setSection] = useState(""),
    [toast, setToast] = useState(null),
    [modal, setModal] = useState(null),
    [mobile, setMobile] = useState(false),
    [selected, setSelected] = useState(null),
    [globalSearch, setGlobalSearch] = useState(""),
    [notifications, setNotifications] = useState(false);
  const knownWaiting = useRef(new Set());
  const notify = (message, error = false) => {
    setToast({ message, error });
  };
  useEffect(() => {
    if (toast) {
      const id = setTimeout(() => setToast(null), 6000);
      return () => clearTimeout(id);
    }
  }, [toast]);
  async function loadSession() {
    try {
      setSession(await api("/session"));
    } catch (e) {
      notify(e.message, true);
    }
  }
  useEffect(() => {
    loadSession();
    // Back from connecting Google Calendar.
    const google = new URLSearchParams(window.location.search).get("google");
    if (google) {
      notify(
        google === "ok" ? "Google Agenda conectada." : google,
        google !== "ok",
      );
      setPage("agenda");
      window.history.replaceState(null, "", "/");
    }
  }, []);
  async function loadCompanies() {
    const list = await api("/companies");
    setCompanies(list);
    if (!list.some((c) => c.id === cid)) setCid(list[0]?.id || "");
  }
  useEffect(() => {
    if (session?.user) loadCompanies().catch((e) => notify(e.message, true));
  }, [session?.user?.id]);
  async function refresh() {
    if (!cid) return;
    const next = await api(`/companies/${cid}/state`);
    setData(next);
    return next;
  }
  useEffect(() => {
    setData(null);
    setSelected(null);
    if (!cid || !session?.user) return;
    remembered.set("company", cid);
    let active = true;
    const update = () =>
      api(`/companies/${cid}/state`)
        .then((d) => {
          if (!active) return;
          setData(d);
          const waiting = d.conversations.filter(
            (c) => c.status === "AGUARDANDO_ATENDENTE",
          );
          if (notifications) {
            for (const c of waiting)
              if (!knownWaiting.current.has(c.id)) {
                notify(`${c.contact} está aguardando atendimento.`);
                chime();
                if (
                  "Notification" in window &&
                  Notification.permission === "granted"
                )
                  new Notification("cAssistAI", {
                    body: tr(`${c.contact} precisa de um atendente.`),
                  });
              }
          }
          knownWaiting.current = new Set(waiting.map((c) => c.id));
        })
        .catch((e) => {
          if (active) notify(e.message, true);
        });
    update();
    const timer = setInterval(update, 5000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [cid, session?.user?.id, notifications]);
  const act = async (fn, message) => {
    try {
      const r = await fn();
      await refresh();
      if (message) notify(message);
      return r;
    } catch (e) {
      notify(e.message, true);
      return null;
    }
  };
  function navigate(p, sub = "") {
    const [target, alias] = pageAliases[p] || [p, ""];
    setPage(target);
    setSection(sub || alias);
    setMobile(false);
    window.scrollTo?.(0, 0);
  }
  async function startSimulation() {
    const r = await act(() =>
      api(`/companies/${cid}/conversations`, {
        method: "POST",
        body: { contact: "Visitante de teste" },
      }),
    );
    if (r) {
      setSelected(r.id);
      navigate("inbox");
    }
  }
  async function enableNotifications() {
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (Audio) {
        alertAudio ||= new Audio();
        await alertAudio.resume();
        chime();
      }
      if ("Notification" in window && Notification.permission === "default")
        await Notification.requestPermission();
    } catch {
      /* permission can be declined */
    }
    setNotifications(true);
    notify("Alertas da fila ativados enquanto este painel estiver aberto.");
  }
  if (!session)
    return (
      <div className="loading">
        <Brand />
        <p>Preparando sua central…</p>
      </div>
    );
  if (!session.user) return <Auth session={session} onDone={loadSession} />;
  const waiting =
      data?.conversations.filter((c) => c.status === "AGUARDANDO_ATENDENTE")
        .length || 0,
    company = data?.company,
    isAdmin = session.user.role === "admin";
  const shared = {
    data,
    cid,
    act,
    notify,
    setModal,
    isAdmin,
    refresh,
    startSimulation,
  };
  return (
    <div className="app">
      <aside className={"sidebar " + (mobile ? "open" : "")}>
        <Brand />
        <div className="workspace-select">
          <span className="workspace-avatar">{(company?.name || "E")[0]}</span>
          <div>
            <small>ESPAÇO DE TRABALHO</small>
            <select
              aria-label="Empresa ativa"
              value={cid}
              onChange={(e) => setCid(e.target.value)}
            >
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="nav-label">SUA CENTRAL</div>
        <nav>
          {pages.map(([id, label, Icon]) => (
            <button
              key={id}
              className={"nav-item " + (page === id ? "active" : "")}
              onClick={() => navigate(id)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {id === "inbox" && waiting > 0 && <b>{waiting}</b>}
              {page === id && <span className="nav-dot" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="profile" onClick={() => setModal("profile")}>
            <span className="avatar">{session.user.name[0].toUpperCase()}</span>
            <span>
              <strong>{session.user.name}</strong>
              <small>{isAdmin ? "Administrador" : "Atendente"}</small>
            </span>
            <MoreHorizontal size={18} />
          </button>
        </div>
      </aside>
      {mobile && (
        <div className="sidebar-overlay" onClick={() => setMobile(false)} />
      )}
      <div className="main">
        <header className="topbar">
          {/* One title per page, Slack-style: the page name lives here only. */}
          <h1 className="top-title">
            {page === "overview"
              ? `Olá, ${session.user.name.split(" ")[0]}.`
              : pages.find((p) => p[0] === page)?.[1]}
          </h1>
          <div className="top-actions">
            {data && (
              <button className="top-test" onClick={startSimulation}>
                <FlaskConical size={16} />
                Testar o bot
              </button>
            )}
            <button
              className={
                "icon-button notification-button " +
                (waiting ? "has-notification" : "")
              }
              onClick={() => {
                enableNotifications();
                navigate("inbox");
              }}
              aria-label="Ativar avisos e abrir conversas"
            >
              <Bell size={20} />
            </button>
            <button
              className="top-avatar"
              onClick={() => setModal("profile")}
              aria-label="Sua conta"
            >
              {session.user.name[0]}
            </button>
          </div>
        </header>
        <main
          className={"content " + (page === "inbox" ? "inbox-content" : "")}
        >
          {data && data.settings.botOn === false && page !== "overview" && (
            <BotOffBanner
              cid={cid}
              act={act}
              refresh={refresh}
              isAdmin={isAdmin}
            />
          )}
          {!data ? (
            <div className="loading-panel">
              Carregando sua empresa…
              {!cid && isAdmin && (
                <Button onClick={() => setModal("company")}>
                  Adicionar empresa
                </Button>
              )}
            </div>
          ) : (
            <>
              {page === "overview" && (
                <HomePage {...shared} user={session.user} navigate={navigate} />
              )}
              {page === "inbox" && (
                <ConversationsPage
                  {...shared}
                  section={section}
                  setSection={setSection}
                  selected={selected}
                  setSelected={setSelected}
                  enableNotifications={enableNotifications}
                />
              )}
              {page === "teach" && (
                <TeachPage
                  {...shared}
                  section={section}
                  search={globalSearch}
                  setSearch={setGlobalSearch}
                />
              )}
              {page === "agenda" && (
                <AgendaPage {...shared} navigate={navigate} />
              )}
              {page === "settings" && (
                <AdjustPage
                  {...shared}
                  section={section}
                  setSection={setSection}
                  companies={companies}
                  setCid={setCid}
                  onCompanies={loadCompanies}
                  user={session.user}
                  logout={async () => {
                    await api("/logout", { method: "POST" });
                    setData(null);
                    await loadSession();
                  }}
                />
              )}
            </>
          )}
          <footer className="footer">
            <span>
              <img src="/cassis.png" alt="" />
              cAssistAI · Atendimento que floresce.
            </span>
            <span>
              v0.1 ·{" "}
              {data?.company.demo
                ? "Base demonstrativa"
                : "Sua central de atendimento"}
            </span>
          </footer>
        </main>
      </div>
      {data && !(page === "inbox" && selected) && (
        <button className="test-bot-button" onClick={startSimulation}>
          <FlaskConical size={18} />
          Testar o bot
        </button>
      )}
      <nav className="bottom-nav" aria-label="Menu">
        {pages.map(([id, label, Icon]) => (
          <button
            key={id}
            className={page === id ? "active" : ""}
            onClick={() => navigate(id)}
          >
            <Icon size={21} />
            <span>{label}</span>
            {id === "inbox" && waiting > 0 && <b>{waiting}</b>}
          </button>
        ))}
      </nav>
      {toast && (
        <div
          className={"toast " + (toast.error ? "toast-error" : "")}
          role="status"
        >
          {toast.error ? <AlertCircle size={19} /> : <CheckCircle2 size={19} />}
          <span>{toast.message}</span>
          <button onClick={() => setToast(null)} aria-label="Fechar aviso">
            <X size={16} />
          </button>
        </div>
      )}
      {modal === "profile" && (
        <Modal title="Sua conta" onClose={() => setModal(null)}>
          <p>
            {session.user.name}
            <br />
            <span className="muted">{session.user.email}</span>
          </p>
          <Button
            variant="secondary"
            icon={LogOut}
            onClick={async () => {
              await api("/logout", { method: "POST" });
              setModal(null);
              setData(null);
              await loadSession();
            }}
          >
            Sair da central
          </Button>
        </Modal>
      )}
      {modal === "company" && (
        <Modal
          title="Uma nova empresa"
          subtitle="Cada empresa tem sua própria base, conversas e números."
          onClose={() => setModal(null)}
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const r = await act(
                () =>
                  api("/companies", {
                    method: "POST",
                    body: Object.fromEntries(new FormData(e.target)),
                  }),
                "Empresa criada.",
              );
              if (r) {
                await loadCompanies();
                setCid(r.id);
                setModal(null);
              }
            }}
          >
            <label>
              Nome da empresa
              <input name="name" required placeholder="Ex.: Studio Flora" />
            </label>
            <label>
              Segmento
              <input name="segment" placeholder="Ex.: Comunicação visual" />
            </label>
            <Button type="submit" icon={Plus}>
              Criar empresa
            </Button>
          </form>
        </Modal>
      )}
    </div>
  );
}
const dayNames = [
  "Domingo",
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
];
const whenLabel = (iso, tz) =>
  new Date(iso).toLocaleString(LOCALE, {
    timeZone: tz,
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
// Days as chips and one time range for all of them; "horário diferente"
// opens one row per day for the cases that need it.
const dayShort = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
function HoursPicker({ value, onChange }) {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const open = order.filter((d) => value[d]);
  const ranges = new Set(open.map((d) => value[d].join("-")));
  const [detailed, setDetailed] = useState(ranges.size > 1);
  const common = open.length ? value[open[0]] : ["08:00", "18:00"];
  const setAll = (range) =>
    onChange(
      Object.fromEntries(
        [0, 1, 2, 3, 4, 5, 6].map((d) => [d, value[d] ? range : null]),
      ),
    );
  const toggleDay = (d) =>
    onChange({ ...value, [d]: value[d] ? null : common });
  return (
    <div className="hours-picker">
      <div className="day-chips">
        {order.map((d) => (
          <button
            key={d}
            type="button"
            className={value[d] ? "on" : ""}
            aria-pressed={Boolean(value[d])}
            onClick={() => toggleDay(d)}
          >
            {dayShort[d]}
          </button>
        ))}
      </div>
      {open.length > 0 && !detailed && (
        <div className="time-range">
          Das
          <input
            type="time"
            aria-label="Começa às"
            value={common[0]}
            onChange={(e) => setAll([e.target.value, common[1]])}
          />
          às
          <input
            type="time"
            aria-label="Termina às"
            value={common[1]}
            onChange={(e) => setAll([common[0], e.target.value])}
          />
        </div>
      )}
      {open.length > 0 && detailed && (
        <div className="hours-grid">
          {open.map((d) => (
            <div key={d} className="time-range">
              <strong>{dayShort[d]}</strong>
              <input
                type="time"
                aria-label={`${dayShort[d]} começa`}
                value={value[d][0]}
                onChange={(e) =>
                  onChange({ ...value, [d]: [e.target.value, value[d][1]] })
                }
              />
              às
              <input
                type="time"
                aria-label={`${dayShort[d]} termina`}
                value={value[d][1]}
                onChange={(e) =>
                  onChange({ ...value, [d]: [value[d][0], e.target.value] })
                }
              />
            </div>
          ))}
        </div>
      )}
      {open.length > 1 && (
        <button
          type="button"
          className="link small"
          onClick={() => {
            if (detailed) setAll(common);
            setDetailed(!detailed);
          }}
        >
          {detailed
            ? "Mesmo horário para todos"
            : "Horário diferente em algum dia"}
        </button>
      )}
    </div>
  );
}
function Toggle({ name, checked, onChange, children }) {
  return (
    <label className="check">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{children}</span>
    </label>
  );
}
const canPickContacts = () =>
  typeof navigator !== "undefined" &&
  "contacts" in navigator &&
  typeof window.ContactsManager !== "undefined";
function TestModePanel({ data, cid, act, notify, refresh, isAdmin }) {
  const [list, setList] = useState({ contacts: [], total: 0, allowed: 0 }),
    [search, setSearch] = useState(""),
    [phone, setPhone] = useState(""),
    [phoneBook, setPhoneBook] = useState(null),
    [picked, setPicked] = useState({}),
    [bookSearch, setBookSearch] = useState("");
  // Inside the Android app the phone's address book comes from the app.
  const nativeApp = typeof window !== "undefined" && window.CassistNative;
  function openPhoneBook() {
    window.__cassistContacts = (contacts) => {
      if (!contacts)
        notify("Sem permissão para ler os contatos do celular.", true);
      else {
        setPicked({});
        setBookSearch("");
        setPhoneBook(contacts);
      }
    };
    window.CassistNative.pickContacts();
  }
  const on = data.settings.testMode;
  const load = () =>
    api(`/companies/${cid}/contacts?q=${encodeURIComponent(search)}`)
      .then(setList)
      .catch((e) => notify(e.message, true));
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [cid, search]);
  async function toggleMode() {
    const r = await act(
      () =>
        api(`/companies/${cid}/settings`, {
          method: "PUT",
          body: { testMode: !on },
        }),
      !on
        ? "Modo teste ligado: só os contatos marcados são atendidos."
        : "Modo teste desligado: o assistente atende todo mundo.",
    );
    if (r) refresh();
  }
  async function add(contacts, source) {
    const r = await act(
      () =>
        api(`/companies/${cid}/contacts`, {
          method: "POST",
          body: { contacts, source },
        }),
      "Contato marcado.",
    );
    if (r) {
      setPhone("");
      load();
    }
  }
  async function pick() {
    try {
      const chosen = await navigator.contacts.select(["name", "tel"], {
        multiple: true,
      });
      const contacts = chosen.flatMap((c) =>
        (c.tel || []).map((tel) => ({ phone: tel, name: c.name?.[0] || "" })),
      );
      if (contacts.length) add(contacts, "agenda");
    } catch {
      /* picker closed */
    }
  }
  return (
    <section className="panel settings-card test-mode">
      <div className="panel-heading">
        <div>
          <h2>Quem o assistente atende</h2>
          <p className="muted small">
            {on
              ? `Modo teste ligado: só responde os contatos marcados (${list.allowed}). As outras pessoas continuam falando com você normalmente e as mensagens delas não ficam guardadas aqui.`
              : "Modo teste desligado: o assistente responde todo mundo que escrever para o WhatsApp conectado."}
          </p>
        </div>
        {isAdmin && (
          <Button variant={on ? "secondary" : ""} onClick={toggleMode}>
            {on ? "Desligar modo teste" : "Ligar modo teste"}
          </Button>
        )}
      </div>
      {on && (
        <>
          <div className="inline-form">
            <input
              aria-label="Buscar contato"
              placeholder="Buscar por nome ou número"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {isAdmin && nativeApp && (
              <Button variant="secondary" onClick={openPhoneBook}>
                Escolher dos contatos do celular
              </Button>
            )}
            {isAdmin && !nativeApp && canPickContacts() && (
              <Button variant="secondary" onClick={pick}>
                Escolher da agenda
              </Button>
            )}
          </div>
          {isAdmin && (
            <form
              className="inline-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (phone.trim()) add([{ phone }], "manual");
              }}
            >
              <input
                aria-label="Adicionar número"
                placeholder="Adicionar número (ex.: 11 98765-4321)"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Button type="submit" icon={Plus} variant="secondary">
                Adicionar
              </Button>
            </form>
          )}
          {list.contacts.length ? (
            <ul className="learned-list contact-list">
              {list.contacts.map((c) => (
                <li key={c.id}>
                  <Toggle
                    checked={Boolean(c.allowed)}
                    onChange={(v) =>
                      isAdmin &&
                      act(() =>
                        api(`/companies/${cid}/contacts/${c.id}`, {
                          method: "POST",
                          body: { allowed: v },
                        }),
                      ).then(load)
                    }
                  >
                    {c.name || "Sem nome"}
                    <span className="muted small">
                      {" "}
                      {c.phone ? `+${c.phone}` : ""}
                      {c.source === "mensagem" && c.last_seen
                        ? ` · escreveu ${new Date(c.last_seen).toLocaleDateString(LOCALE)}`
                        : ""}
                    </span>
                  </Toggle>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted small">
              {search
                ? "Nenhum contato encontrado."
                : "Os contatos do WhatsApp aparecem aqui alguns minutos depois de conectar o número. Você também pode adicionar um número acima."}
            </p>
          )}
        </>
      )}
      {phoneBook && (
        <Modal
          title="Contatos do celular"
          subtitle="Marque quem o assistente pode atender. Só os marcados vão para o cAssistAI."
          onClose={() => setPhoneBook(null)}
        >
          <input
            className="book-search"
            aria-label="Buscar nos contatos do celular"
            placeholder="Buscar por nome ou número"
            value={bookSearch}
            onChange={(e) => setBookSearch(e.target.value)}
          />
          <ul className="learned-list contact-list">
            {phoneBook
              .map((c, i) => ({ ...c, i }))
              .filter(
                (c) =>
                  !bookSearch ||
                  c.name.toLowerCase().includes(bookSearch.toLowerCase()) ||
                  c.phone
                    .replace(/\D/g, "")
                    .includes(bookSearch.replace(/\D/g, "") || "#"),
              )
              .slice(0, 300)
              .map((c) => (
                <li key={c.i}>
                  <Toggle
                    checked={Boolean(picked[c.i])}
                    onChange={(v) => setPicked((p) => ({ ...p, [c.i]: v }))}
                  >
                    {c.name || "Sem nome"}{" "}
                    <span className="muted small">{c.phone}</span>
                  </Toggle>
                </li>
              ))}
          </ul>
          <Button
            icon={Check}
            disabled={!Object.values(picked).some(Boolean)}
            onClick={async () => {
              const chosen = phoneBook.filter((_, i) => picked[i]);
              await add(
                chosen.map((c) => ({ phone: c.phone, name: c.name })),
                "agenda",
              );
              setPhoneBook(null);
            }}
          >
            Marcar {Object.values(picked).filter(Boolean).length} contato(s)
          </Button>
        </Modal>
      )}
    </section>
  );
}
// part="teach": what the assistant knows and asks (page Ensinar).
// part="settings": who it answers and what it may do (Ajustes → Atendimento).
function AssistantPage({ data, cid, act, notify, refresh, isAdmin, part }) {
  const teachPart = part === "teach";
  const [settings, setSettings] = useState(data.settings),
    [teach, setTeach] = useState(""),
    [answers, setAnswers] = useState({});
  useEffect(() => setSettings(data.settings), [cid]);
  const set = (k, v) => setSettings((s) => ({ ...s, [k]: v }));
  const setDay = (d, v) =>
    setSettings((s) => ({ ...s, days: { ...s.days, [d]: v } }));
  async function sendOwner(text, questionId) {
    const r = await act(() =>
      api(`/companies/${cid}/owner/message`, {
        method: "POST",
        body: { text, questionId },
      }),
    );
    if (r) {
      notify(r.ownerReply);
      refresh();
    }
    return r;
  }
  async function save() {
    const r = await act(
      () =>
        api(`/companies/${cid}/settings`, { method: "PUT", body: settings }),
      "Pronto, salvo.",
    );
    if (r) refresh();
  }
  return (
    <>
      {!teachPart && (
        <TestModePanel
          data={data}
          cid={cid}
          act={act}
          notify={notify}
          refresh={refresh}
          isAdmin={isAdmin}
        />
      )}
      {teachPart && data.ownerQuestions.length > 0 && (
        <section className="panel owner-questions">
          <h2>O assistente quer saber</h2>
          {data.ownerQuestions.map((q) => (
            <form
              key={q.id}
              className="owner-question"
              onSubmit={async (e) => {
                e.preventDefault();
                const text = answers[q.id]?.trim();
                if (!text) return;
                const r = await sendOwner(text, q.id);
                if (r) setAnswers((a) => ({ ...a, [q.id]: "" }));
              }}
            >
              <p>
                <Badge tone="outline">#{q.code}</Badge>{" "}
                <strong>{q.question}</strong>
                <br />
                <span className="muted small">
                  {q.contact || "Cliente"} perguntou: “{q.customer_text}”
                </span>
              </p>
              <div className="inline-form">
                <input
                  aria-label={`Resposta para: ${q.question}`}
                  placeholder="Sua resposta (ex.: não vendemos fruta)"
                  value={answers[q.id] || ""}
                  onChange={(e) =>
                    setAnswers((a) => ({ ...a, [q.id]: e.target.value }))
                  }
                />
                <Button type="submit" icon={Send}>
                  Responder
                </Button>
              </div>
            </form>
          ))}
        </section>
      )}
      {teachPart && (
        <TeamChat
          data={data}
          cid={cid}
          act={act}
          refresh={refresh}
          isAdmin={isAdmin}
          groupName={settings.teamGroup}
        />
      )}
      {teachPart && data.recentQuestions?.length > 0 && (
        <section className="panel settings-card owner-questions">
          <h2>Últimas perguntas à equipe</h2>
          <ul className="learned-list">
            {data.recentQuestions.map((q) => (
              <li key={q.code + q.created}>
                <span>
                  <Badge tone="outline">#{q.code}</Badge> {q.question}
                  <br />
                  <span className="muted small">
                    {q.contact || "Cliente"} · {date(q.created)}{" "}
                    {time(q.created)}
                    {q.answer
                      ? ` · resposta da equipe: “${q.answer.slice(0, 120)}”`
                      : ""}
                  </span>
                </span>
                <Badge
                  tone={
                    q.status === "RESPONDIDA"
                      ? "green"
                      : q.status === "PENDENTE"
                        ? "outline"
                        : "neutral"
                  }
                >
                  {q.status === "RESPONDIDA"
                    ? "Cliente respondido"
                    : q.status === "PENDENTE"
                      ? "Aguardando a equipe"
                      : q.status === "COM_ATENDENTE"
                        ? "Com atendente"
                        : "Passou do prazo"}
                </Badge>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="settings-grid">
        {teachPart && (
          <section className="panel settings-card">
            <h2>O que ele sabe</h2>
            <p className="muted small">
              {data.teamGroup
                ? `Pelo celular: escreva no grupo “${settings.teamGroup}” do WhatsApp. O assistente também faz as perguntas por lá.`
                : data.ownerChannel
                  ? `Grupo “${settings.teamGroup}” não encontrado: por enquanto o assistente usa a conversa com você mesmo (“Você”) no WhatsApp conectado.`
                  : "Conecte o WhatsApp para o assistente consultar a equipe por mensagem."}
            </p>
            {data.pendingLearning.length > 0 && (
              <>
                <h3>Esperando sua confirmação</h3>
                <ul className="learned-list">
                  {data.pendingLearning.map((l) => (
                    <li key={l.id}>
                      <span>
                        <Badge tone="outline">#{l.code}</Badge>{" "}
                        {l.item.kind === "product"
                          ? `${l.item.nome}: ${BRL(l.item.preco * 100)}${l.item.unidade === "M2" ? " por m²" : ""}`
                          : l.item.kind === "faq"
                            ? `${l.item.pergunta} → ${l.item.resposta}`
                            : l.item.texto}
                        <br />
                        <span className="muted small">{l.reason}</span>
                      </span>
                      <span className="row-actions">
                        {[
                          [true, "Salvar"],
                          [false, "Descartar"],
                        ].map(([keep, label]) => (
                          <Button
                            key={label}
                            variant="secondary"
                            onClick={() =>
                              act(
                                () =>
                                  api(`/companies/${cid}/learning/${l.id}`, {
                                    method: "POST",
                                    body: { keep },
                                  }),
                                keep ? "Salvo." : "Descartado.",
                              ).then(refresh)
                            }
                          >
                            {label}
                          </Button>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <h3>O que ele já aprendeu</h3>
            {data.learned.length ? (
              <ul className="learned-list">
                {data.learned.map((l) => (
                  <li key={l.id}>
                    <span>
                      {l.kind === "product"
                        ? `${l.data.nome}: ${BRL(l.data.preco * 100)}${l.data.unidade === "M2" ? " por m²" : ""}`
                        : l.kind === "faq"
                          ? `${l.data.pergunta} → ${l.data.resposta}`
                          : l.data.texto}
                    </span>
                    <button
                      className="icon-button"
                      aria-label="Esquecer"
                      onClick={() =>
                        act(
                          () =>
                            api(`/companies/${cid}/learned/${l.id}`, {
                              method: "DELETE",
                            }),
                          "Esquecido.",
                        ).then(refresh)
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted small">Nada ainda.</p>
            )}
          </section>
        )}
        {!teachPart && (
          <section className="panel settings-card">
            <h2>O que ele faz sozinho</h2>
            <p className="muted">
              Desligado: o assistente passa a conversa para um atendente.
            </p>
            <Toggle checked={settings.faq} onChange={(v) => set("faq", v)}>
              Tirar dúvidas
            </Toggle>
            <Toggle
              checked={settings.quotes}
              onChange={(v) => set("quotes", v)}
            >
              Fazer orçamentos
            </Toggle>
            <Toggle
              checked={settings.booking}
              onChange={(v) => set("booking", v)}
            >
              Fazer agendamentos
            </Toggle>
            <Toggle
              checked={settings.askOwner}
              onChange={(v) => set("askOwner", v)}
            >
              Consultar a equipe quando não souber
            </Toggle>
            <Toggle
              checked={settings.notifyOwner}
              onChange={(v) => set("notifyOwner", v)}
            >
              Avisar a equipe quando precisar de atendente
            </Toggle>
            <h3>Quando o bot atende</h3>
            <Toggle
              checked={settings.botAlways}
              onChange={(v) => set("botAlways", v)}
            >
              O tempo todo
            </Toggle>
            {!settings.botAlways && (
              <>
                <p className="muted small">
                  Fora destes horários o bot não responde: as conversas ficam
                  para você.
                </p>
                <HoursPicker
                  value={settings.botDays}
                  onChange={(days) => set("botDays", days)}
                />
              </>
            )}
            <h3>Horário da empresa</h3>
            <Toggle
              checked={settings.hoursSet}
              onChange={(v) => set("hoursSet", v)}
            >
              Informar aos clientes (e usar nos agendamentos)
            </Toggle>
            {settings.hoursSet && (
              <HoursPicker
                value={settings.days}
                onChange={(days) => set("days", days)}
              />
            )}
            {settings.booking && (
              <label>
                Duração de cada horário agendado
                <select
                  value={settings.slot}
                  onChange={(e) => set("slot", Number(e.target.value))}
                >
                  {[15, 30, 45, 60, 90, 120].map((m) => (
                    <option key={m} value={m}>
                      {m < 60
                        ? `${m} minutos`
                        : `${m / 60} hora${m > 60 ? "s" : ""}`}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {settings.booking && (
              <label>
                Intervalo entre agendamentos
                <select
                  value={settings.gap}
                  onChange={(e) => set("gap", Number(e.target.value))}
                >
                  {[0, 5, 10, 15, 30, 60].map((m) => (
                    <option key={m} value={m}>
                      {m ? `${m} minutos` : "Sem intervalo"}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <h3>Equipe no WhatsApp</h3>
            <p className="muted small">
              Crie um grupo no WhatsApp com o número conectado e as pessoas da
              equipe. O assistente pergunta ali quando não souber, avisa
              reservas e transferências e aprende com as respostas.
            </p>
            <label>
              Nome do grupo
              <input
                value={settings.teamGroup}
                onChange={(e) => set("teamGroup", e.target.value)}
              />
            </label>
            <p className="muted small">
              {data.teamGroup
                ? "✅ Grupo encontrado."
                : "Grupo ainda não encontrado no WhatsApp conectado."}
            </p>
            <label>
              Tempo para a equipe responder antes de passar para um atendente
              <select
                value={settings.teamTimeout}
                onChange={(e) => set("teamTimeout", Number(e.target.value))}
              >
                {[60, 120, 180, 300, 600].map((sec) => (
                  <option key={sec} value={sec}>
                    {`${sec / 60} ${sec > 60 ? "minutos" : "minuto"}`}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Quem pode ensinar o assistente pelo grupo (um número com DDI e DDD
              por linha; vazio = todos do grupo)
              <textarea
                rows={3}
                value={(settings.authorized || []).join("\n")}
                onChange={(e) =>
                  set(
                    "authorized",
                    e.target.value.split(/\n|,/).map((v) => v.trim()),
                  )
                }
                placeholder="5511987654321"
              />
            </label>
            {settings.booking && !settings.hoursSet && (
              <p className="error">
                Para agendar, ligue e preencha o horário de funcionamento.
              </p>
            )}
            {isAdmin && (
              <Button onClick={save} icon={Check}>
                Salvar
              </Button>
            )}
          </section>
        )}
      </div>
    </>
  );
}
// One-time Google key, pasted here instead of editing files on the server.
function GoogleSetup({ redirect, act, refresh }) {
  const [id, setId] = useState(""),
    [secret, setSecret] = useState("");
  return (
    <details className="panel settings-card fold" open>
      <summary>Ligar o Google Agenda (uma vez, uns 10 minutos)</summary>
      <ol className="setup-steps">
        <li>
          No computador, abra{" "}
          <a
            href="https://console.cloud.google.com"
            target="_blank"
            rel="noreferrer"
          >
            console.cloud.google.com
          </a>{" "}
          com a sua conta Google e crie um projeto (ex.: “cAssistAI”).
        </li>
        <li>
          Em <strong>APIs e serviços → Biblioteca</strong>, ative a{" "}
          <strong>Google Calendar API</strong>.
        </li>
        <li>
          Em <strong>Tela de consentimento OAuth</strong> (Google Auth
          Platform), escolha <strong>Externo</strong>, preencha nome e e-mail e
          adicione o seu Gmail como <strong>usuário de teste</strong>.
        </li>
        <li>
          Em{" "}
          <strong>Credenciais → Criar credenciais → ID do cliente OAuth</strong>
          , tipo <strong>Aplicativo da Web</strong>. Em “URIs de
          redirecionamento autorizados”, cole:
          <input readOnly value={redirect} onFocus={(e) => e.target.select()} />
        </li>
        <li>Copie o ID do cliente e a chave secreta e cole aqui:</li>
      </ol>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const r = await act(
            () =>
              api("/google/config", {
                method: "PUT",
                body: { clientId: id.trim(), clientSecret: secret.trim() },
              }),
            "Chave do Google salva. Agora toque em Conectar Google Agenda.",
          );
          if (r) refresh();
        }}
      >
        <label>
          ID do cliente
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="…apps.googleusercontent.com"
            required
          />
        </label>
        <label>
          Chave secreta do cliente
          <PasswordInput
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            required
          />
        </label>
        <Button type="submit" icon={Check}>
          Salvar chave do Google
        </Button>
      </form>
      <p className="muted small">
        No app do celular, a autorização abre no navegador; depois é só voltar
        para o app.
      </p>
    </details>
  );
}
function AgendaPage({ data, cid, act, refresh, isAdmin, navigate }) {
  const upcoming = data.bookings.filter((b) => b.status !== "CANCELADO");
  return (
    <>
      <PageTitle
        main
        title="Agenda"
        description="Horários marcados pelo assistente. Confirme com o cliente e marque aqui."
      >
        {isAdmin && data.google.connected && (
          <Button
            variant="secondary"
            onClick={() =>
              act(
                () => api(`/companies/${cid}/google`, { method: "DELETE" }),
                "Google Agenda desconectada.",
              ).then(refresh)
            }
          >
            Desconectar Google Agenda
          </Button>
        )}
        {isAdmin && data.google.configured && !data.google.connected && (
          <Button
            icon={CalendarDays}
            onClick={async () => {
              const r = await act(() =>
                api(`/companies/${cid}/google/connect`),
              );
              if (r?.url) window.location.href = r.url;
            }}
          >
            Conectar Google Agenda
          </Button>
        )}
      </PageTitle>
      {!data.settings.booking && (
        <div className="subtle-note">
          <AlertCircle size={17} />
          Agendamentos estão desligados. Ligue em{" "}
          <button
            className="link"
            onClick={() => navigate("settings", "atendimento")}
          >
            Ajustes → Atendimento
          </button>
          .
        </div>
      )}
      {isAdmin && !data.google.configured && (
        <GoogleSetup
          redirect={data.google.redirect}
          act={act}
          refresh={refresh}
        />
      )}
      <div className="subtle-note">
        <CalendarDays size={17} />
        {data.google.connected
          ? "Google Agenda conectada: o assistente só oferece horários livres nela e cria o evento “[A confirmar]”."
          : data.google.configured
            ? "Conecte o Google Agenda para o assistente ver seus compromissos e marcar lá."
            : "Sem Google Agenda: os horários ficam só aqui. Para usar o Google, siga o passo a passo acima."}
      </div>
      <section className="panel">
        {upcoming.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Quando</th>
                <th>Cliente</th>
                <th>Serviço</th>
                <th>Situação</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {upcoming.map((b) => (
                <tr key={b.id}>
                  <td>{whenLabel(b.start, data.settings.tz)}</td>
                  <td>{b.customer}</td>
                  <td>{b.service || "—"}</td>
                  <td>
                    <Badge
                      tone={b.status === "CONFIRMADO" ? "green" : "neutral"}
                    >
                      {b.status === "CONFIRMADO" ? "Confirmado" : "A confirmar"}
                    </Badge>
                  </td>
                  <td className="row-actions">
                    {b.status === "PENDENTE" && (
                      <Button
                        variant="secondary"
                        onClick={() =>
                          act(
                            () =>
                              api(`/companies/${cid}/bookings/${b.id}/status`, {
                                method: "POST",
                                body: { status: "CONFIRMADO" },
                              }),
                            "Confirmado.",
                          ).then(refresh)
                        }
                      >
                        Confirmar
                      </Button>
                    )}
                    <Button
                      variant="secondary"
                      onClick={() =>
                        act(
                          () =>
                            api(`/companies/${cid}/bookings/${b.id}/status`, {
                              method: "POST",
                              body: { status: "CANCELADO" },
                            }),
                          "Cancelado.",
                        ).then(refresh)
                      }
                    >
                      Cancelar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <Empty icon={CalendarDays} title="Nenhum horário marcado">
            Quando o assistente agendar algo, aparece aqui.
          </Empty>
        )}
      </section>
    </>
  );
}
function Tabs({ options, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {options.map(([id, label, count]) => (
        <button
          key={id}
          role="tab"
          aria-selected={value === id}
          className={value === id ? "active" : ""}
          onClick={() => onChange(id)}
        >
          {label}
          {count ? <b>{count}</b> : null}
        </button>
      ))}
    </div>
  );
}
// The main switch: the bot answers customers or stays completely quiet.
async function setBotOn(on, { cid, act, refresh }) {
  const r = await act(
    () =>
      api(`/companies/${cid}/settings`, { method: "PUT", body: { botOn: on } }),
    on
      ? "Atendimento ligado: o bot voltou a responder."
      : "Atendimento desligado: o bot não responde ninguém.",
  );
  if (r) refresh();
}
function BotPower({ data, cid, act, refresh, isAdmin }) {
  const on = data.settings.botOn !== false;
  return (
    <section className={"bot-power " + (on ? "on" : "off")}>
      <span className="power-dot" />
      <div>
        <strong>{on ? "Atendimento ligado" : "Atendimento desligado"}</strong>
        <span className="small">
          {!on
            ? "O bot não responde ninguém. As mensagens ficam para você."
            : data.settings.testMode
              ? "Modo teste: responde só os contatos marcados."
              : "O bot está respondendo os clientes."}
        </span>
      </div>
      <label className="check power-switch">
        <input
          type="checkbox"
          aria-label="Atendimento do bot"
          checked={on}
          disabled={!isAdmin}
          onChange={(e) => setBotOn(e.target.checked, { cid, act, refresh })}
        />
      </label>
    </section>
  );
}
function BotOffBanner({ cid, act, refresh, isAdmin }) {
  return (
    <div className="bot-off-banner" role="status">
      <span className="power-dot" />
      <span>Atendimento desligado: o bot não está respondendo.</span>
      {isAdmin && (
        <button onClick={() => setBotOn(true, { cid, act, refresh })}>
          Ligar
        </button>
      )}
    </div>
  );
}
// Início: what needs the owner now, plus the first steps until they are done.
function HomePage({
  data,
  user,
  navigate,
  startSimulation,
  cid,
  act,
  refresh,
  isAdmin,
}) {
  const first = user.name.split(" ")[0];
  const known =
    (data.knowledge?.products?.length || 0) +
    (data.knowledge?.faqs?.length || 0) +
    data.learned.length;
  const steps = [
    {
      done: data.numbers.some((n) => n.status === "online"),
      title: "Conectar o WhatsApp",
      text: "Pelo código de 8 letras, direto no celular.",
      go: () => navigate("settings", "whatsapp"),
    },
    {
      done: !data.settings.testMode || data.contactsAllowed > 0,
      title: "Escolher quem o bot atende",
      text: "No modo teste, ele só responde quem você marcar.",
      go: () => navigate("settings", "atendimento"),
    },
    {
      done: data.teamGroup,
      title: `Criar o grupo “${data.settings.teamGroup}” no WhatsApp`,
      text: "Com o número conectado e a sua equipe. É onde ele aprende.",
      go: () => navigate("settings", "atendimento"),
    },
    {
      done: known >= 5,
      title: "Ensinar pelo menos 5 coisas",
      text: "Preços, serviços, horários, o que não vende…",
      go: () => navigate("teach"),
    },
    {
      done: data.conversations.length > 0,
      title: "Testar o bot",
      text: "Converse com ele como se fosse um cliente.",
      go: startSimulation,
    },
  ];
  const doneCount = steps.filter((s) => s.done).length;
  const todo = [
    ...data.conversations
      .filter((c) => c.status === "AGUARDANDO_ATENDENTE")
      .map((c) => ({
        key: "c" + c.id,
        icon: Headphones,
        text: `${c.contact} espera uma pessoa`,
        sub: c.last_message,
        label: "Abrir conversa",
        go: () => navigate("inbox"),
      })),
    ...data.ownerQuestions.map((q) => ({
      key: "q" + q.id,
      icon: Sparkles,
      text: `O bot quer saber: ${q.question}`,
      sub: `${q.contact || "Cliente"} perguntou “${q.customer_text}”`,
      label: "Responder",
      go: () => navigate("teach"),
    })),
    ...data.pendingLearning.map((l) => ({
      key: "l" + l.id,
      icon: CheckCircle2,
      text: "Confirmar o que ele aprendeu",
      sub: l.reason,
      label: "Ver",
      go: () => navigate("teach"),
    })),
    ...data.bookings
      .filter((b) => b.status === "PENDENTE")
      .map((b) => ({
        key: "b" + b.id,
        icon: CalendarDays,
        text: `Confirmar horário de ${b.customer}`,
        sub: `${whenLabel(b.start, data.settings.tz)}${b.service ? " · " + b.service : ""}`,
        label: "Ver agenda",
        go: () => navigate("agenda"),
      })),
    ...data.quotes
      .filter((q) => q.status === "ACEITO")
      .map((q) => ({
        key: "o" + q.id,
        icon: FileText,
        text: `Orçamento aceito: ${q.product}`,
        sub: `${BRL(q.total)} · confirme a venda`,
        label: "Ver orçamento",
        go: () => navigate("inbox", "quotes"),
      })),
  ];
  const month = new Date().toISOString().slice(0, 7);
  return (
    <>
      <PageTitle
        main
        title={`Olá, ${first}.`}
        description="Aqui está o que precisa de você."
      />
      <BotPower
        data={data}
        cid={cid}
        act={act}
        refresh={refresh}
        isAdmin={isAdmin}
      />
      {doneCount < steps.length && (
        <section className="panel settings-card first-steps">
          <h2>
            Primeiros passos{" "}
            <span className="muted small">
              {doneCount} de {steps.length}
            </span>
          </h2>
          <div className="progress">
            <span style={{ width: `${(doneCount / steps.length) * 100}%` }} />
          </div>
          <ol>
            {steps.map((s) => (
              <li key={s.title} className={s.done ? "done" : ""}>
                {s.done ? <CheckCircle2 size={20} /> : <span className="dot" />}
                <div>
                  <strong>{s.title}</strong>
                  <span className="muted small">{s.text}</span>
                </div>
                {!s.done && (
                  <Button variant="secondary" onClick={s.go}>
                    Fazer
                  </Button>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}
      <section className="panel settings-card">
        <h2>O que precisa de você</h2>
        {todo.length ? (
          <ul className="todo-list">
            {todo.map((t) => (
              <li key={t.key}>
                <t.icon size={20} />
                <div>
                  <strong>{t.text}</strong>
                  {t.sub && (
                    <span className="muted small" translate="no">
                      {t.sub}
                    </span>
                  )}
                </div>
                <Button onClick={t.go}>{t.label}</Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Tudo em dia ✅ O assistente está cuidando.</p>
        )}
      </section>
      <div className="mini-stats">
        <div>
          <strong>
            {
              data.conversations.filter(
                (c) =>
                  c.mode !== "simulation" && c.updated.slice(0, 7) === month,
              ).length
            }
          </strong>
          <span>conversas no mês</span>
        </div>
        <div>
          <strong>{data.quotes.length}</strong>
          <span>orçamentos</span>
        </div>
        <div>
          <strong>
            {data.quotes.filter((q) => q.status === "VENDA_CONFIRMADA").length}
          </strong>
          <span>vendas confirmadas</span>
        </div>
      </div>
    </>
  );
}
function ConversationsPage(props) {
  const { data, section, setSection, startSimulation, enableNotifications } =
    props;
  const tab = section === "quotes" ? "quotes" : "chats";
  const waiting = data.conversations.filter(
    (c) => c.status === "AGUARDANDO_ATENDENTE",
  ).length;
  return (
    <>
      <PageTitle
        main
        title="Conversas"
        description="O assistente atende; você entra quando precisar."
      >
        {/* On phones the top bar already has the bell and "Testar o bot". */}
        <span className="desktop-only">
          <Button variant="secondary" icon={Bell} onClick={enableNotifications}>
            Ativar avisos
          </Button>
          <Button icon={FlaskConical} onClick={startSimulation}>
            Nova simulação
          </Button>
        </span>
      </PageTitle>
      <Tabs
        value={tab}
        onChange={(id) => setSection(id === "quotes" ? "quotes" : "")}
        options={[
          ["chats", "Mensagens", waiting],
          ["quotes", "Orçamentos", 0],
        ]}
      />
      {tab === "chats" ? <Inbox {...props} /> : <Quotes {...props} embedded />}
    </>
  );
}
// The owner's chat with the assistant (same as the WhatsApp group).
function TeamChat({ data, cid, act, refresh, isAdmin, groupName }) {
  const [messages, setMessages] = useState([]),
    [text, setText] = useState(""),
    [sending, setSending] = useState(false);
  const bottom = useRef();
  const load = () =>
    api(`/companies/${cid}/team/chat`)
      .then((r) => setMessages(r.messages))
      .catch(() => {});
  useEffect(() => {
    load();
  }, [cid]);
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "nearest" });
  }, [messages.length]);
  async function send(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value || sending) return;
    setSending(true);
    setMessages((m) => [...m, { role: "team", text: value }]);
    setText("");
    const r = await act(() =>
      api(`/companies/${cid}/owner/message`, {
        method: "POST",
        body: { text: value },
      }),
    );
    setSending(false);
    if (r) {
      await load();
      setMessages((m) =>
        m.some((x) => x.role === "bot" && x.text.includes(r.ownerReply))
          ? m
          : [...m, { role: "bot", text: r.ownerReply }],
      );
      refresh();
    }
  }
  return (
    <section className="panel settings-card team-chat">
      <h2>Converse com seu assistente</h2>
      <p className="muted small">
        Ensine do seu jeito: “bolo de cenoura R$ 30”, “não vendemos comida”,
        “abrimos sábado das 8 ao meio-dia”. Ou pergunte: “o que você sabe sobre
        preços?”. É a mesma conversa do grupo “{groupName}” no WhatsApp, onde
        você também pode mandar áudio.
      </p>
      <div className="team-messages">
        {messages.length ? (
          messages.map((m, i) => (
            <div
              key={i}
              className={"team-msg " + (m.role === "bot" ? "bot" : "me")}
              translate="no"
            >
              {m.text.replace(/^🤖\s*/, "")}
            </div>
          ))
        ) : (
          <p className="muted small">Comece contando algo sobre a empresa.</p>
        )}
        <span ref={bottom} />
      </div>
      {isAdmin && (
        <form className="inline-form" onSubmit={send}>
          <input
            aria-label="Ensinar o assistente"
            placeholder="Escreva para o assistente…"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button type="submit" icon={Send} disabled={sending}>
            Enviar
          </Button>
        </form>
      )}
    </section>
  );
}
function TeachPage(props) {
  const { data, section } = props;
  return (
    <>
      <PageTitle
        main
        title="Ensinar"
        description="Converse com seu assistente, responda o que ele perguntou e veja o que ele já sabe."
      />
      <AssistantPage {...props} part="teach" />
      <details
        className="panel settings-card fold"
        open={section === "planilha" || !data.knowledge}
      >
        <summary>Planilha (Excel) — para muitos produtos de uma vez</summary>
        <Knowledge {...props} />
      </details>
    </>
  );
}
function AdjustPage(props) {
  const { section, setSection, companies, setCid, user, logout, isAdmin, cid } =
    props;
  const tab = ["whatsapp", "empresa"].includes(section)
    ? section
    : "atendimento";
  return (
    <>
      <PageTitle
        main
        title="Ajustes"
        description="Como o assistente atende, o WhatsApp e a sua empresa."
      />
      <Tabs
        value={tab}
        onChange={setSection}
        options={[
          ["atendimento", "Atendimento"],
          ["whatsapp", "WhatsApp"],
          ["empresa", "Empresa"],
        ]}
      />
      {tab === "atendimento" && <AssistantPage {...props} part="settings" />}
      {tab === "whatsapp" && <Numbers {...props} />}
      {tab === "empresa" && (
        <>
          {companies.length > 1 && (
            <section className="panel settings-card">
              <label>
                Trocar de empresa
                <select value={cid} onChange={(e) => setCid(e.target.value)}>
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </section>
          )}
          <SettingsPage {...props} />
          <Usage {...props} />
          <section className="panel settings-card">
            <h2>Sua conta</h2>
            <p>
              {user.name} · <span className="muted">{user.email}</span> ·{" "}
              {isAdmin ? "Administrador" : "Atendente"}
            </p>
            <label className="field">
              <span>Idioma do painel</span>
              <select
                value={savedLang()}
                onChange={(e) => setLang(e.target.value)}
              >
                <option value="auto">Automático (idioma do celular)</option>
                {LANGS.map(([code, name]) => (
                  <option key={code} value={code} translate="no">
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <Button variant="secondary" icon={LogOut} onClick={logout}>
              Sair
            </Button>
          </section>
        </>
      )}
    </>
  );
}
function PageTitle({ eyebrow, title, description, children, main }) {
  // main: the page's own title, already shown in the top bar.
  return (
    <div className={"page-heading" + (main ? " main-heading" : "")}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="heading-actions">{children}</div>
    </div>
  );
}
function Knowledge({ data, cid, act, notify, search, setSearch, isAdmin }) {
  const [uploading, setUploading] = useState(false),
    [preview, setPreview] = useState(null),
    [errors, setErrors] = useState([]),
    [history, setHistory] = useState(null);
  const input = useRef();
  const products =
    data.knowledge?.products.filter((p) =>
      (p.nome + " " + p.codigo + " " + p.categoria)
        .toLowerCase()
        .includes(search.toLowerCase()),
    ) || [];
  async function upload(file) {
    if (!file) return;
    setUploading(true);
    setErrors([]);
    const form = new FormData();
    form.append("file", file);
    try {
      setPreview(
        await api(`/companies/${cid}/import`, { method: "POST", body: form }),
      );
    } catch (e) {
      setErrors(e.details || [e.message]);
      notify(e.message, true);
    } finally {
      setUploading(false);
      if (input.current) input.current.value = "";
    }
  }
  return (
    <>
      <PageTitle
        eyebrow="CONHECIMENTO QUE ACOLHE"
        title="A base do seu assistente"
        description="Sua empresa ensina. O assistente transforma em boas respostas."
      >
        <a className="button secondary" href="/api/template">
          <Download size={17} />
          Baixar modelo
        </a>
        {isAdmin && (
          <Button
            icon={Upload}
            disabled={uploading}
            onClick={() => input.current.click()}
          >
            {uploading ? "Lendo planilha…" : "Importar Excel"}
          </Button>
        )}
      </PageTitle>
      <input
        type="file"
        accept=".xlsx"
        ref={input}
        hidden
        onChange={(e) => upload(e.target.files[0])}
      />
      <div className="import-banner">
        <div className="file-box">
          <FileSpreadsheet size={29} />
        </div>
        <div>
          <h3>Uma planilha. Todo o seu conhecimento.</h3>
          <p>
            Preencha empresa, produtos, perguntas e condições. Revise tudo antes
            de ativar.
          </p>
          <a href="/api/template?sample=1">
            Baixar exemplo preenchido da Formato <ArrowUpRight size={14} />
          </a>
        </div>
        <Badge tone="outline">Excel .xlsx · até 5 MB</Badge>
      </div>
      {errors.length > 0 && (
        <div className="error">
          <strong>Precisamos ajustar alguns campos:</strong>
          <ul>
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="knowledge-metrics">
        <div>
          <BookOpen size={18} />
          <strong>{data.knowledge?.products.length || 0}</strong>
          <span>produtos e variantes</span>
        </div>
        <div>
          <MessageCircle size={18} />
          <strong>{data.knowledge?.faqs.length || 0}</strong>
          <span>respostas aprovadas</span>
        </div>
        <div>
          <History size={18} />
          <strong>v{data.knowledge?.version || 0}</strong>
          <span>versão ativa</span>
        </div>
        {isAdmin && (
          <button
            className="text-button"
            onClick={async () => {
              try {
                setHistory(await api(`/companies/${cid}/knowledge/history`));
              } catch (e) {
                notify(e.message, true);
              }
            }}
          >
            Histórico <ChevronRight size={16} />
          </button>
        )}
      </div>
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Catálogo de produtos</h2>
            <p>
              {data.company.demo
                ? "Dados demonstrativos. Confirme preços antes de usar em atendimento real."
                : "Preços e regras que o bot pode usar nos orçamentos."}
            </p>
          </div>
          <div className="search-field">
            <Search size={16} />
            <input
              aria-label="Filtrar produtos"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar produto ou código"
            />
          </div>
        </div>
        {products.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Categoria</th>
                  <th>Preço</th>
                  <th>Entrada</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.codigo}>
                    <td>
                      <div className="product-cell">
                        <span className="product-icon">
                          <FileText size={19} />
                        </span>
                        <span>
                          <strong>{p.nome}</strong>
                          <small>
                            {p.codigo} · {p.prazo || "Prazo a confirmar"}
                          </small>
                        </span>
                      </div>
                    </td>
                    <td>{p.categoria || "Geral"}</td>
                    <td className="price">
                      {BRL(Math.round(p.preco * 100))}
                      <small> / {p.unidade === "M2" ? "m²" : "un."}</small>
                    </td>
                    <td>
                      {p.entrada === null ? "A confirmar" : p.entrada + "%"}
                    </td>
                    <td>
                      <Badge tone={p.ativo ? "green" : "neutral"}>
                        {p.ativo ? "Ativo" : "Inativo"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty
            icon={BookOpen}
            title={
              search
                ? "Nenhum produto encontrado"
                : "Sua base está esperando por você"
            }
          >
            Importe uma planilha ou ajuste a busca.
          </Empty>
        )}
      </section>
      {!!data.knowledge?.faqs.length && (
        <section className="panel faq-panel">
          <div className="panel-heading">
            <h2>Respostas que o assistente já conhece</h2>
            <Badge>{data.knowledge.faqs.length} perguntas</Badge>
          </div>
          {data.knowledge.faqs.map((f, i) => (
            <details key={i}>
              <summary>
                {f.pergunta}
                <ChevronDown size={17} />
              </summary>
              <p>{f.resposta}</p>
            </details>
          ))}
        </section>
      )}
      {preview && (
        <Modal
          title="Revise sua nova base"
          subtitle="A versão atual será substituída. Orçamentos anteriores serão preservados."
          onClose={() => setPreview(null)}
        >
          <div className="preview-counts">
            <span>
              <strong>{preview.products.length}</strong> produtos
            </span>
            <span>
              <strong>{preview.faqs.length}</strong> respostas
            </span>
          </div>
          <p>
            <strong>{preview.company.nome}</strong>
            <br />
            {preview.company.segmento}
          </p>
          {preview.removed.length > 0 && (
            <div className="warning">
              {preview.removed.length} produto(s) sairão da base ativa:{" "}
              {preview.removed.join(", ")}
            </div>
          )}
          <div className="preview-list">
            {preview.products.slice(0, 6).map((p) => (
              <div key={p.codigo}>
                <span>{p.nome}</span>
                <strong>{BRL(p.preco * 100)}</strong>
              </div>
            ))}
          </div>
          <Button
            icon={Check}
            onClick={async () => {
              const r = await act(
                () =>
                  api(`/companies/${cid}/import/${preview.id}/activate`, {
                    method: "POST",
                  }),
                "Conhecimento ativado com sucesso.",
              );
              if (r) setPreview(null);
            }}
          >
            Confirmar e ativar base
          </Button>
        </Modal>
      )}
      {history && (
        <Modal
          title="Versões do conhecimento"
          subtitle="Restaurar cria uma nova versão com os dados selecionados."
          onClose={() => setHistory(null)}
        >
          {history.length ? (
            history.map((h) => (
              <div className="history-row" key={h.version}>
                <span>
                  Versão {h.version} · {date(h.created)}
                </span>
                {h.version === data.knowledge?.version ? (
                  <Badge>Ativa</Badge>
                ) : (
                  <Button
                    variant="secondary"
                    onClick={async () => {
                      const r = await act(
                        () =>
                          api(`/companies/${cid}/knowledge/restore`, {
                            method: "POST",
                            body: { version: h.version },
                          }),
                        "Versão restaurada.",
                      );
                      if (r) setHistory(null);
                    }}
                  >
                    Restaurar
                  </Button>
                )}
              </div>
            ))
          ) : (
            <p>Nenhuma versão ainda.</p>
          )}
        </Modal>
      )}
    </>
  );
}
function Inbox({
  data,
  cid,
  act,
  notify,
  selected,
  setSelected,
  startSimulation,
  enableNotifications,
}) {
  const [conversation, setConversation] = useState(null),
    [text, setText] = useState(""),
    [sending, setSending] = useState(false),
    [filter, setFilter] = useState("all"),
    [role, setRole] = useState("customer");
  const bottom = useRef();
  const list = data.conversations.filter(
    (c) => filter === "all" || c.status === "AGUARDANDO_ATENDENTE",
  );
  const load = () =>
    api(`/companies/${cid}/conversations/${selected}`).then(setConversation);
  useEffect(() => {
    setConversation(null);
    setRole("customer");
    if (!selected) return;
    let active = true;
    const update = () =>
      api(`/companies/${cid}/conversations/${selected}`)
        .then((c) => active && setConversation(c))
        .catch((e) => active && notify(e.message, true));
    update();
    const t = setInterval(update, 2500);
    return () => {
      active = false;
      clearInterval(t);
    };
  }, [selected, cid]);
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [conversation?.messages.length]);
  async function send(value = text) {
    if (!value.trim() || sending) return;
    setSending(true);
    try {
      await api(`/companies/${cid}/conversations/${selected}/message`, {
        method: "POST",
        body: {
          text: value,
          role: conversation.mode === "simulation" ? role : "human",
        },
      });
      setText("");
      await load();
      await act(async () => ({ ok: true }));
    } catch (e) {
      notify(e.message, true);
    } finally {
      setSending(false);
    }
  }
  async function change(status) {
    const r = await act(
      () =>
        api(`/companies/${cid}/conversations/${selected}/status`, {
          method: "POST",
          body: { status },
        }),
      status === "BOT_ATIVO"
        ? "Assistente retomou a conversa."
        : "Situação atualizada.",
    );
    if (r) {
      await load();
      if (status === "EM_ATENDIMENTO_HUMANO") setRole("human");
    }
  }
  return (
    <>
      <div className={"inbox-layout " + (selected ? "has-selection" : "")}>
        <aside className="conversation-list">
          <div className="list-tabs">
            <button
              className={filter === "all" ? "selected" : ""}
              onClick={() => setFilter("all")}
            >
              Todas <span>{data.conversations.length}</span>
            </button>
            <button
              className={filter === "waiting" ? "selected" : ""}
              onClick={() => setFilter("waiting")}
            >
              Esperando você
            </button>
          </div>
          {list.length ? (
            list.map((c) => (
              <button
                key={c.id}
                className={
                  "conversation-item " + (selected === c.id ? "selected" : "")
                }
                onClick={() => setSelected(c.id)}
              >
                <span
                  className={
                    "avatar " + (c.mode === "simulation" ? "lavender" : "")
                  }
                >
                  {c.mode === "simulation" ? (
                    <FlaskConical size={18} />
                  ) : (
                    c.contact[0]
                  )}
                </span>
                <div>
                  <div>
                    <strong>{c.contact}</strong>
                    <small>{time(c.updated)}</small>
                  </div>
                  <p translate={c.last_message ? "no" : undefined}>
                    {c.last_message || "Comece uma conversa"}
                  </p>
                  <span
                    className={
                      "conversation-status " +
                      (c.status === "AGUARDANDO_ATENDENTE"
                        ? "waiting"
                        : c.status === "EM_ATENDIMENTO_HUMANO"
                          ? "human"
                          : c.status === "ENCERRADA"
                            ? "closed"
                            : "bot")
                    }
                  >
                    {statusNames[c.status]}
                  </span>
                </div>
              </button>
            ))
          ) : (
            <div className="list-empty">Nenhuma conversa por aqui.</div>
          )}
        </aside>
        <section className="chat-panel">
          {!conversation ? (
            <Empty icon={MessageCircle} title="Escolha uma conversa">
              Ou crie uma simulação para experimentar o atendimento com os dados
              da empresa.
            </Empty>
          ) : (
            <>
              <div className="chat-heading">
                <button
                  className="icon-button chat-back"
                  onClick={() => setSelected(null)}
                  aria-label="Voltar para a lista"
                >
                  <ChevronRight
                    size={20}
                    style={{ transform: "rotate(180deg)" }}
                  />
                </button>
                <span className="avatar lavender">
                  {conversation.mode === "simulation" ? (
                    <FlaskConical size={19} />
                  ) : (
                    conversation.contact[0]
                  )}
                </span>
                <div>
                  <strong>{conversation.contact}</strong>
                  <small>
                    {conversation.mode === "simulation"
                      ? "Simulação · não envia ao WhatsApp"
                      : "Conversa via WhatsApp"}
                  </small>
                </div>
                <div className="chat-controls">
                  {conversation.status !== "EM_ATENDIMENTO_HUMANO" && (
                    <Button
                      icon={Headphones}
                      onClick={() => change("EM_ATENDIMENTO_HUMANO")}
                    >
                      Eu assumo
                    </Button>
                  )}
                  {conversation.status !== "BOT_ATIVO" && (
                    <Button
                      variant="secondary"
                      icon={Play}
                      onClick={() => change("BOT_ATIVO")}
                    >
                      Devolver ao bot
                    </Button>
                  )}
                </div>
              </div>
              {conversation.status === "AGUARDANDO_ATENDENTE" && (
                <div className="chat-notice">
                  <Headphones size={16} />
                  Esperando você. Enquanto isso o assistente continua
                  respondendo outras dúvidas.
                </div>
              )}
              <div className="messages">
                <div className="chat-day">
                  Hoje ·{" "}
                  {conversation.mode === "simulation"
                    ? "ambiente de teste"
                    : "atendimento"}
                </div>
                {!conversation.messages.length && (
                  <div className="chat-welcome">
                    <img src="/cassis.png" alt="" />
                    <h3>Vamos experimentar?</h3>
                    <p>
                      Converse como um cliente. Seu assistente vai usar a base
                      da empresa.
                    </p>
                    <div>
                      {[
                        "Olá!",
                        "Quero ver o catálogo",
                        "Preciso de um atendente",
                      ].map((s) => (
                        <button key={s} onClick={() => send(s)}>
                          {s}
                          <ArrowUpRight size={14} />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {conversation.messages.map((m) => (
                  <div key={m.id} className={"message " + m.role}>
                    <small>
                      {m.role === "customer"
                        ? "Cliente"
                        : m.role === "bot"
                          ? "cAssistAI"
                          : "Atendente"}
                    </small>
                    <div translate="no">{m.text}</div>
                    <footer>
                      {time(m.created)}
                      {m.role !== "customer" && (
                        <span>
                          {m.state === "sent" ? (
                            <CheckCheck size={13} />
                          ) : m.state === "queued" ? (
                            "Na fila"
                          ) : m.state === "cancelled" ? (
                            "Cancelada"
                          ) : (
                            "Envio a confirmar"
                          )}
                        </span>
                      )}
                    </footer>
                  </div>
                ))}
                {sending && (
                  <div className="typing">
                    <span />
                    <span />
                    <span />
                  </div>
                )}
                <div ref={bottom} />
              </div>
              <form
                className="composer"
                onSubmit={(e) => {
                  e.preventDefault();
                  send();
                }}
              >
                {conversation.mode === "simulation" && (
                  <div className="role-selector">
                    <FlaskConical size={14} />
                    <span>Você está simulando:</span>
                    <select
                      aria-label="Papel no simulador"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    >
                      <option value="customer">Cliente</option>
                      <option
                        value="human"
                        disabled={conversation.status === "BOT_ATIVO"}
                      >
                        Atendente
                      </option>
                    </select>
                    <span>Fora da franquia comercial</span>
                  </div>
                )}
                <div className="composer-input">
                  <textarea
                    aria-label="Mensagem"
                    placeholder={
                      conversation.mode === "simulation"
                        ? "Escreva como seu cliente…"
                        : conversation.status === "BOT_ATIVO"
                          ? "Assuma a conversa para responder"
                          : "Escreva sua resposta…"
                    }
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        send();
                      }
                    }}
                    disabled={
                      conversation.mode === "whatsapp" &&
                      conversation.status === "BOT_ATIVO"
                    }
                    rows={2}
                  />
                  <button
                    type="submit"
                    disabled={
                      sending ||
                      !text.trim() ||
                      (conversation.mode === "whatsapp" &&
                        conversation.status === "BOT_ATIVO")
                    }
                    aria-label="Enviar mensagem"
                  >
                    <Send size={19} />
                  </button>
                </div>
              </form>
            </>
          )}
        </section>
      </div>
    </>
  );
}
function Quotes({ data, cid, act, startSimulation, embedded }) {
  const [filter, setFilter] = useState("all"),
    [detail, setDetail] = useState(null);
  const quotes = data.quotes.filter(
    (q) => filter === "all" || q.status === filter,
  );
  const simIds = new Set(
    data.conversations.filter((c) => c.mode === "simulation").map((c) => c.id),
  );
  return (
    <>
      {!embedded && (
        <PageTitle
          title="Do interesse à venda"
          description="Orçamentos claros. Cada próximo passo acompanhado."
        >
          <Button icon={FlaskConical} onClick={startSimulation}>
            Testar um orçamento
          </Button>
        </PageTitle>
      )}
      <div className="quote-summary">
        {[
          ["Orçamentos enviados", data.quotes.length],
          ["Aceitos", data.quotes.filter((q) => q.status === "ACEITO").length],
          [
            "Vendas confirmadas",
            data.quotes.filter((q) => q.status === "VENDA_CONFIRMADA").length,
          ],
        ].map(([label, n]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{n}</strong>
          </div>
        ))}
        <div>
          <span>Total confirmado</span>
          <strong>
            {BRL(
              data.quotes
                .filter((q) => q.status === "VENDA_CONFIRMADA")
                .reduce((s, q) => s + q.total, 0),
            )}
          </strong>
        </div>
      </div>
      <section className="panel">
        <div className="panel-heading">
          <h2>Seus orçamentos</h2>
          <select
            aria-label="Filtrar orçamentos"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">Todos os estados</option>
            {[
              "ENVIADO",
              "ACEITO",
              "VENDA_CONFIRMADA",
              "PERDIDO",
              "CANCELADO",
            ].map((s) => (
              <option key={s} value={s}>
                {statusNames[s]}
              </option>
            ))}
          </select>
        </div>
        {quotes.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Orçamento</th>
                  <th>Produto</th>
                  <th>Total</th>
                  <th>Situação</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {quotes.map((q) => (
                  <tr key={q.id}>
                    <td>
                      <strong>{q.code}</strong>
                      <small className="block">
                        {date(q.created)}
                        {simIds.has(q.conversation_id) ? " · Simulação" : ""}
                      </small>
                    </td>
                    <td>
                      {q.quantity} × {q.product}
                    </td>
                    <td className="price">{BRL(q.total)}</td>
                    <td>
                      <Badge
                        tone={
                          q.status === "VENDA_CONFIRMADA"
                            ? "green"
                            : q.status === "ACEITO"
                              ? "amber"
                              : ""
                        }
                      >
                        {statusNames[q.status]}
                      </Badge>
                    </td>
                    <td>
                      <button
                        className="text-button"
                        onClick={() => setDetail(q)}
                      >
                        Detalhes <ArrowUpRight size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty
            icon={FileText}
            title="O próximo orçamento começa em uma conversa"
          >
            Peça um produto ao assistente no simulador para acompanhar todo o
            fluxo.
          </Empty>
        )}
      </section>
      <div className="subtle-note">
        <ShieldCheck size={17} />
        Aceite não é confirmação de pagamento. A venda é confirmada por um
        funcionário. Os totais acima incluem simulações identificadas.
      </div>
      {detail && (
        <Modal
          title={detail.code}
          subtitle={`Base de conhecimento v${detail.knowledge_version} · ${simIds.has(detail.conversation_id) ? "Simulação" : "WhatsApp"}`}
          onClose={() => setDetail(null)}
        >
          <div className="quote-detail">
            <p>
              {detail.quantity} × {detail.product}
            </p>
            <strong>{BRL(detail.total)}</strong>
            <span>
              Entrada:{" "}
              {detail.deposit === null ? "A confirmar" : BRL(detail.deposit)}
            </span>
            <p className="muted">
              Prazo: {JSON.parse(detail.conditions).prazo || "A confirmar"}
            </p>
            <Badge>{statusNames[detail.status]}</Badge>
          </div>
          <div className="modal-actions">
            {(detail.status === "ENVIADO"
              ? ["ACEITO", "PERDIDO"]
              : detail.status === "ACEITO"
                ? ["VENDA_CONFIRMADA", "PERDIDO"]
                : []
            ).map((status) => (
              <Button
                key={status}
                variant={status === "PERDIDO" ? "secondary" : ""}
                onClick={async () => {
                  const r = await act(
                    () =>
                      api(`/companies/${cid}/quotes/${detail.id}/status`, {
                        method: "POST",
                        body: { status },
                      }),
                    "Orçamento atualizado.",
                  );
                  if (r) setDetail(null);
                }}
              >
                {status === "ACEITO"
                  ? "Registrar aceite"
                  : status === "PERDIDO"
                    ? "Marcar como perdido"
                    : "Confirmar venda"}
              </Button>
            ))}
          </div>
        </Modal>
      )}
    </>
  );
}
function Numbers({ data, cid, act, notify, isAdmin }) {
  const [adding, setAdding] = useState(false),
    [credentials, setCredentials] = useState(null),
    [qr, setQr] = useState(null),
    [remove, setRemove] = useState(null);
  useEffect(() => {
    if (!qr?.id) return;
    const timer = setInterval(async () => {
      try {
        const r = await api(`/companies/${cid}/numbers/${qr.id}/qr`);
        setQr((v) => ({ ...v, ...r }));
      } catch (e) {
        // Polling: a brief drop is normal while switching to WhatsApp.
        if (!e.offline) notify(e.message, true);
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [qr?.id, cid]);
  return (
    <>
      <PageTitle
        title="Cada número, uma conexão"
        description="O WhatsApp roda no computador ou servidor do cliente. Você acompanha por aqui."
      >
        {isAdmin && (
          <Button
            icon={Plus}
            onClick={() => setAdding(true)}
            disabled={data.numbers.length >= data.company.number_limit}
          >
            Adicionar WhatsApp
          </Button>
        )}
      </PageTitle>
      <div className="connection-notice">
        <div className="round-icon">
          <Smartphone size={23} />
        </div>
        <div>
          <h3>Seu número precisa de um conector local.</h3>
          <p>
            {data.localConnectors
              ? "Clique em Adicionar WhatsApp e escaneie o QR Code com o celular. Este computador precisa ficar ligado e com o cAssistAI aberto."
              : "Cadastre a conexão, instale o conector e escaneie o QR Code com o WhatsApp autorizado. O computador precisa ficar ligado e conectado."}
          </p>
        </div>
        <Badge tone="outline">
          {data.numbers.length} de {data.company.number_limit} números
        </Badge>
      </div>
      {data.numbers.length ? (
        <div className="number-grid">
          {data.numbers.map((n) => (
            <section className="panel number-card" key={n.id}>
              <div className="panel-heading">
                <span className="stat-icon green">
                  <Smartphone size={22} />
                </span>
                <Badge tone={n.status === "online" ? "green" : "neutral"}>
                  {n.status === "online"
                    ? "Conectado"
                    : n.status === "connecting"
                      ? "Conectando"
                      : "Offline"}
                </Badge>
              </div>
              <h3>{n.label}</h3>
              <p>{n.phone || "Número será identificado após o pareamento"}</p>
              <small>
                Último contato:{" "}
                {n.heartbeat
                  ? new Date(n.heartbeat).toLocaleString(LOCALE)
                  : "aguardando conector"}
              </small>
              {isAdmin && (
                <div className="number-actions">
                  <Button
                    variant="secondary"
                    onClick={() => setQr({ id: n.id, qr: null })}
                  >
                    Ver QR Code
                  </Button>
                  <button
                    className="icon-button"
                    aria-label={`Remover ${n.label}`}
                    onClick={() => setRemove(n)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              )}
            </section>
          ))}
        </div>
      ) : (
        <section className="panel">
          <Empty
            icon={Smartphone}
            title="Seu primeiro WhatsApp está a um passo"
          >
            Cadastre uma conexão para receber as instruções de instalação.
            Nenhum número está conectado ainda.
          </Empty>
        </section>
      )}
      <div className="subtle-note">
        <AlertCircle size={17} />
        Integração por QR Code não oficial. Pode exigir reconexão e está sujeita
        a mudanças ou bloqueios pelo WhatsApp.
      </div>
      {adding && (
        <Modal
          title="Adicionar um WhatsApp"
          subtitle="O limite é definido por conta. Este cadastro ainda não conecta o número."
          onClose={() => setAdding(false)}
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const r = await act(() =>
                api(`/companies/${cid}/numbers`, {
                  method: "POST",
                  body: Object.fromEntries(new FormData(e.target)),
                }),
              );
              if (r) {
                setAdding(false);
                // Local mode: the connector already started on this computer.
                if (r.local) setQr({ id: r.id, qr: null });
                else setCredentials(r);
              }
            }}
          >
            <label>
              Nome da conexão
              <input
                name="label"
                required
                placeholder="Ex.: Atendimento principal"
              />
            </label>
            <Button type="submit" icon={Plus}>
              Criar conexão
            </Button>
          </form>
        </Modal>
      )}
      {credentials && (
        <Modal
          title="Instale o conector"
          subtitle="Guarde este token. Ele só é exibido uma vez e dá acesso a esta conexão."
          onClose={() => setCredentials(null)}
        >
          <ol className="setup-steps">
            <li>
              No computador do cliente, instale Node.js 24 e baixe este
              repositório.
            </li>
            <li>
              Na pasta <code>connector</code>, execute <code>npm ci</code>.
            </li>
            <li>
              Copie <code>.env.example</code> para <code>.env</code> e
              configure:
            </li>
          </ol>
          <label>
            Endereço da central
            <input readOnly value={window.location.origin} />
          </label>
          <p className="muted small">
            Para outro computador, use o endereço HTTPS público da central, não
            localhost.
          </p>
          <label>
            CONNECTOR_TOKEN
            <input readOnly value={credentials.token} />
          </label>
          <Button
            variant="secondary"
            icon={Copy}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(credentials.token);
                notify("Token copiado.");
              } catch {
                notify("Copie o token diretamente do campo.", true);
              }
            }}
          >
            Copiar token
          </Button>
          <p>
            Execute <code>npm start</code>. Depois, abra “Ver QR Code” e
            autorize no WhatsApp.
          </p>
        </Modal>
      )}
      {qr && (
        <Modal
          title="Conectar ao WhatsApp"
          subtitle="Leia o código de DENTRO do WhatsApp. A câmera do celular ou um leitor de QR só mostram um texto e não conectam."
          onClose={() => setQr(null)}
        >
          {qr.status === "online" ? (
            <Empty icon={CheckCircle2} title="WhatsApp conectado">
              Pronto! As mensagens que chegarem nesse número serão respondidas
              pelo assistente.
            </Empty>
          ) : (
            <>
              <ol className="setup-steps">
                <li>Abra o WhatsApp no celular.</li>
                <li>
                  Android: toque nos três pontinhos (⋮). iPhone: toque em
                  Configurações.
                </li>
                <li>
                  Toque em <strong>Aparelhos conectados</strong> →{" "}
                  <strong>Conectar um aparelho</strong>.
                </li>
                <li>Aponte o celular para o QR Code abaixo.</li>
              </ol>
              {qr.qr ? (
                <img
                  className="qr-image"
                  src={qr.qr}
                  alt="QR Code para conectar o WhatsApp"
                />
              ) : (
                <Empty icon={WifiOff} title="Aguardando o conector">
                  {data.localConnectors
                    ? "Preparando a conexão neste computador. O QR Code aparece aqui em alguns segundos."
                    : "Inicie o serviço na máquina do cliente. O QR Code real aparecerá aqui quando estiver disponível."}
                </Empty>
              )}
              <h3>Prefere sem QR Code? Conecte com um código</h3>
              {qr.pair_code ? (
                <>
                  <p className="pair-code">
                    {qr.pair_code.replace(/^(\w{4})-?(\w{4})$/, "$1-$2")}
                  </p>
                  <p className="muted small">
                    No celular, em Conectar um aparelho, toque em{" "}
                    <strong>Conectar com número de telefone</strong> e digite
                    este código. Se ele mudar aqui, use o novo: o WhatsApp troca
                    o código depois de alguns instantes. Código para +
                    {qr.pair_phone}.
                  </p>
                  <p className="muted small">
                    Não funcionou? Confira em Aparelhos conectados se já não há
                    4 aparelhos (o limite do WhatsApp) e remova um antigo.
                  </p>
                </>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const phone = new FormData(e.target).get("phone");
                    const r = await act(() =>
                      api(`/companies/${cid}/numbers/${qr.id}/pair`, {
                        method: "POST",
                        body: { phone },
                      }),
                    );
                    if (r)
                      notify("Gerando o código… aparece aqui em instantes.");
                  }}
                >
                  <label>
                    Número do WhatsApp, com o código do país
                    <input
                      name="phone"
                      inputMode="tel"
                      required
                      placeholder="Ex.: +44 7535 971940 ou +55 11 98765-4321"
                    />
                  </label>
                  <Button type="submit" variant="secondary">
                    Gerar código
                  </Button>
                </form>
              )}
            </>
          )}
        </Modal>
      )}
      {remove && (
        <Modal
          title="Remover conexão?"
          subtitle="O token será revogado. As conversas serão preservadas e encerradas."
          onClose={() => setRemove(null)}
        >
          <Button
            variant="danger"
            onClick={async () => {
              const r = await act(
                () =>
                  api(`/companies/${cid}/numbers/${remove.id}`, {
                    method: "DELETE",
                  }),
                "Conexão removida.",
              );
              if (r) setRemove(null);
            }}
          >
            Remover {remove.label}
          </Button>
        </Modal>
      )}
    </>
  );
}
function Usage({ data }) {
  const confirmed = data.usage
      .filter((u) => u.kind === "bot" && u.state === "confirmed")
      .reduce((a, u) => a + u.count, 0),
    reserved = data.usage
      .filter((u) => u.kind === "bot" && u.state === "reserved")
      .reduce((a, u) => a + u.count, 0),
    simulation = data.usage
      .filter((u) => u.kind === "simulation")
      .reduce((a, u) => a + u.count, 0);
  return (
    <>
      <PageTitle
        title="Clareza em cada resposta"
        description="Acompanhe a franquia de atendimento e o uso de inteligência artificial."
      />
      <div className="usage-grid">
        <section className="panel usage-main">
          <span className="eyebrow">
            FRANQUIA MENSAL ·{" "}
            {new Date().toLocaleDateString(LOCALE, {
              month: "long",
              year: "numeric",
            })}
          </span>
          <h2>
            {count(confirmed)}{" "}
            <small>/ {count(data.company.quota)} respostas</small>
          </h2>
          <div className="progress-track">
            <span
              style={{
                width:
                  Math.min(
                    100,
                    (100 * (confirmed + reserved)) /
                      Math.max(1, data.company.quota),
                  ) + "%",
              }}
            />
          </div>
          <div className="progress-label">
            <span>{reserved} reservadas ou com envio a confirmar</span>
            <strong>
              {count(Math.max(0, data.company.quota - confirmed - reserved))}{" "}
              disponíveis
            </strong>
          </div>
          <p className="muted">
            Uma resposta lógica do bot conta uma vez. Mensagens humanas e
            simulações não consomem a franquia.
          </p>
        </section>
        <section className="panel simulation-usage">
          <FlaskConical size={25} />
          <h2>{count(simulation)}</h2>
          <strong>respostas no simulador</strong>
          <p>
            Fora da franquia comercial. Se IA externa estiver configurada, ela
            pode gerar custo de API.
          </p>
        </section>
      </div>
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Inteligência artificial</h2>
            <p>
              {data.aiConfigured
                ? "Provedor configurado no servidor."
                : "Modo por regras ativo. Funciona com sua planilha, sem chave de IA."}
            </p>
          </div>
          <Badge tone={data.aiConfigured ? "green" : "neutral"}>
            {data.aiConfigured ? "IA configurada" : "Sem provedor externo"}
          </Badge>
        </div>
        <div className="ai-stats">
          <div>
            <strong>{count(data.ai.calls)}</strong>
            <span>chamadas registradas</span>
          </div>
          <div>
            <strong>{count(data.ai.input)}</strong>
            <span>tokens de entrada</span>
          </div>
          <div>
            <strong>{count(data.ai.output)}</strong>
            <span>tokens de saída</span>
          </div>
          <div>
            <strong>
              {data.ai.cost === null
                ? "Não calculado"
                : new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 4,
                  }).format(data.ai.cost)}
            </strong>
            <span>custo estimado em USD</span>
          </div>
        </div>
      </section>
      <div className="subtle-note">
        <AlertCircle size={17} />
        Tarifas de IA precisam ser configuradas e verificadas pelo
        administrador. Mensalidade, pacotes e cobrança automática ainda não
        estão ativados.
      </div>
    </>
  );
}
function SettingsPage({
  data,
  cid,
  act,
  notify,
  isAdmin,
  setModal,
  onCompanies,
}) {
  const [users, setUsers] = useState([]),
    [adding, setAdding] = useState(false);
  useEffect(() => {
    api(`/companies/${cid}/users`)
      .then(setUsers)
      .catch((e) => notify(e.message, true));
  }, [cid, adding]);
  return (
    <>
      {isAdmin && (
        <div className="section-actions">
          {/* Only the platform owner adds client companies. */}
          <Button
            icon={Building2}
            variant="secondary"
            onClick={() => setModal("company")}
          >
            Nova empresa
          </Button>
        </div>
      )}
      <div className="settings-grid">
        <section className="panel settings-card">
          <h2>Dados da empresa</h2>
          <form
            key={data.company.id}
            onSubmit={async (e) => {
              e.preventDefault();
              const body = Object.fromEntries(new FormData(e.target));
              body.number_limit = Number(body.number_limit);
              body.quota = Number(body.quota);
              const r = await act(
                () => api(`/companies/${cid}`, { method: "PATCH", body }),
                "Configurações salvas.",
              );
              if (r) onCompanies();
            }}
          >
            <label>
              Nome da empresa
              <input
                name="name"
                required
                defaultValue={data.company.name}
                disabled={!isAdmin}
              />
            </label>
            <label>
              Segmento
              <input
                name="segment"
                defaultValue={data.company.segment}
                disabled={!isAdmin}
              />
            </label>
            <div className="form-grid">
              <label>
                Números permitidos
                <input
                  type="number"
                  min="1"
                  max="100"
                  name="number_limit"
                  required
                  defaultValue={data.company.number_limit}
                  disabled={!isAdmin}
                />
              </label>
              <label>
                Respostas por mês
                <input
                  type="number"
                  min="0"
                  max="10000000"
                  name="quota"
                  required
                  defaultValue={data.company.quota}
                  disabled={!isAdmin}
                />
              </label>
            </div>
            {isAdmin && (
              <Button type="submit" icon={Check}>
                Salvar configurações
              </Button>
            )}
          </form>
        </section>
        <section className="panel settings-card">
          <div className="panel-heading">
            <div>
              <h2>Quem cuida das conversas</h2>
              <p>Funcionários com acesso apenas a esta empresa.</p>
            </div>
            <Users size={21} />
          </div>
          {users.length ? (
            users.map((u) => (
              <div className="user-row" key={u.id}>
                <span className="avatar">{u.name[0]}</span>
                <div>
                  <strong>{u.name}</strong>
                  <small>{u.email}</small>
                </div>
                <Badge>Atendente</Badge>
              </div>
            ))
          ) : (
            <p className="muted">
              Nenhum funcionário cadastrado. A conta administradora já tem
              acesso a esta empresa.
            </p>
          )}
          {isAdmin && (
            <Button
              variant="secondary"
              icon={Plus}
              onClick={() => setAdding(true)}
            >
              Adicionar funcionário
            </Button>
          )}
          <div className="settings-note">
            <ShieldCheck size={20} />
            <p>
              O administrador define o plano. Funcionários respondem conversas e
              acompanham orçamentos.
            </p>
          </div>
        </section>
      </div>
      {adding && (
        <Modal
          title="Adicionar funcionário"
          subtitle="Compartilhe a senha por um canal seguro. O funcionário terá acesso somente a esta empresa."
          onClose={() => setAdding(false)}
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const r = await act(
                () =>
                  api(`/companies/${cid}/users`, {
                    method: "POST",
                    body: Object.fromEntries(new FormData(e.target)),
                  }),
                "Funcionário cadastrado.",
              );
              if (r) setAdding(false);
            }}
          >
            <label>
              Nome
              <input name="name" required />
            </label>
            <label>
              E-mail
              <input name="email" type="email" required />
            </label>
            <label>
              Senha inicial
              <PasswordInput
                name="password"
                minLength={10}
                required
                autoComplete="new-password"
              />
            </label>
            <Button type="submit" icon={Plus}>
              Criar acesso
            </Button>
          </form>
        </Modal>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
startTranslation();
