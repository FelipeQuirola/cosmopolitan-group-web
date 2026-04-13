import { useEffect, useMemo, useRef, useState } from "react";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { COMPANY, FLOW, Node, Choice } from "../../lib/chatFlow";
import RobotIcon from "./RobotIcon";

type Msg = { from: "bot" | "user"; text: string };

const BRAND = "#2EB9FF";

function mergeVars(prev: Record<string, string>, next?: Record<string, string>) {
  if (!next) return prev;
  return { ...prev, ...next };
}

function buildLeadMessage(vars: Record<string, string>) {
  const lines: string[] = [];
  lines.push(`Hola, vengo desde la web de ${COMPANY.name}.`);
  if (vars.servicio) lines.push(`Servicio: ${vars.servicio}`);
  if (vars.etapa) lines.push(`Etapa: ${vars.etapa}`);
  if (vars.busqueda) lines.push(`Búsqueda: ${vars.busqueda}`);
  if (vars.marcaModelo) lines.push(`Marca/Modelo: ${vars.marcaModelo}`);
  if (vars.uso) lines.push(`Uso: ${vars.uso}`);
  if (vars.presupuesto) lines.push(`Presupuesto: ${vars.presupuesto}`);
  if (vars.ingreso) lines.push(`Ingreso aprox.: ${vars.ingreso}`);
  if (vars.tipoSeguro) lines.push(`Seguro: ${vars.tipoSeguro}`);
  if (vars.cobertura) lines.push(`Cobertura: ${vars.cobertura}`);
  if (vars.foco) lines.push(`Preferencia: ${vars.foco}`);
  if (vars.rastreo) lines.push(`Rastreo: ${vars.rastreo}`);
  if (vars.flota) lines.push(`Flota: ${vars.flota}`);
  if (vars.proposito) lines.push(`Propósito: ${vars.proposito}`);
  if (vars.deudas) lines.push(`Deudas: ${vars.deudas}`);
  if (vars.objetivo) lines.push(`Objetivo: ${vars.objetivo}`);
  if (vars.asesoria) lines.push(`Asesoría: ${vars.asesoria}`);
  if (vars.cita) lines.push(`Cita: ${vars.cita}`);
  if (vars.detalle) lines.push(`Detalle: ${vars.detalle}`);
  if (vars.nombre) lines.push(`Nombre: ${vars.nombre}`);

  lines.push("¿Me ayudan con asesoría por favor?");
  return lines.join("\n");
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [nodeId, setNodeId] = useState<string>("start");
  const [vars, setVars] = useState<Record<string, string>>({});
  const [messages, setMessages] = useState<Msg[]>([]);
  const [inputValue, setInputValue] = useState("");

  const listRef = useRef<HTMLDivElement | null>(null);
  const node: Node = FLOW[nodeId];

  useEffect(() => {
    // pequeño efecto “typing” del bot
    node.messages.forEach((m, idx) => {
      setTimeout(() => {
        setMessages((prev) => [...prev, { from: "bot", text: m }]);
      }, idx * 180);
    });

    setInputValue("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodeId]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  const leadText = useMemo(() => buildLeadMessage(vars), [vars]);
  const waPhone = COMPANY.phones[0];
  const waLink = useMemo(() => buildWhatsAppLink(waPhone, leadText), [waPhone, leadText]);

  function reset() {
    setMessages([]);
    setVars({});
    setNodeId("start");
  }

  function pushUser(text: string) {
    setMessages((prev) => [...prev, { from: "user", text }]);
  }

  function handleChoice(c: Choice) {
    pushUser(c.label);
    setVars((prev) => mergeVars(prev, c.set));

    if (c.next) {
      setTimeout(() => setNodeId(c.next!), 150);
    } else {
      setTimeout(() => setNodeId("start"), 150);
    }
  }

  function handleSubmitInput() {
    if (!node.input) return;

    const val = inputValue.trim();
    const key = node.input.key;

    if (!val && !node.input.optional) return;

    if (val) {
      pushUser(val);
      setVars((prev) => ({ ...prev, [key]: val }));
    } else {
      pushUser("Omitir");
    }

    setTimeout(() => setNodeId(node.input!.next), 150);
  }

  return (
    <>
      {/* Animaciones mini (sin librerías) */}
      <style>{`
        @keyframes cwPanelIn {
          from { opacity: 0; transform: translateY(10px) scale(.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes cwPulse {
          0%   { transform: translateY(0) scale(1); box-shadow: 0 10px 26px rgba(0,0,0,.18); }
          50%  { transform: translateY(-2px) scale(1.03); box-shadow: 0 14px 34px rgba(0,0,0,.22); }
          100% { transform: translateY(0) scale(1); box-shadow: 0 10px 26px rgba(0,0,0,.18); }
        }
        @keyframes cwMsgIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          ...styles.fab,
          background: BRAND,
          color: "#001018",
          animation: open ? "none" : "cwPulse 2.4s ease-in-out infinite",
        }}
        aria-label={open ? "Cerrar chat" : "Abrir chat"}
        title={open ? "Cerrar" : "Chat"}
      >
        {open ? (
          <span style={{ fontSize: 24, lineHeight: 1, fontWeight: 900 }}>×</span>
        ) : (
          <span style={{ color: "#001018" }}>
            <RobotIcon size={22} />
          </span>
        )}
      </button>

      {open && (
        <div style={{ ...styles.panel, animation: "cwPanelIn 160ms ease-out" }}>
          <div style={{ ...styles.header, borderBottomColor: "rgba(0,0,0,.06)" }}>
            <div>
              <div style={{ fontWeight: 900 }}>{COMPANY.name}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                Asistente • Te conecta por WhatsApp
              </div>
            </div>
            <button onClick={reset} style={styles.resetBtn}>
              Reiniciar
            </button>
          </div>

          <div ref={listRef} style={styles.body}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  ...styles.msg,
                  ...(m.from === "bot" ? styles.msgBot : styles.msgUser),
                  animation: "cwMsgIn 140ms ease-out",
                }}
              >
                {m.text.split("\n").map((line, idx) => (
                  <div key={idx}>{line}</div>
                ))}
              </div>
            ))}
          </div>

          <div style={styles.actions}>
            {node.choices && node.choices.length > 0 && (
              <div style={styles.grid}>
                {node.choices.map((c) => (
                  <button key={c.id} style={styles.btn} onClick={() => handleChoice(c)}>
                    {c.label}
                  </button>
                ))}
              </div>
            )}

            {node.input && (
              <div style={{ display: "grid", gap: 8 }}>
                <input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={node.input.placeholder}
                  style={styles.input}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSubmitInput();
                  }}
                />
                <button style={styles.primary} onClick={handleSubmitInput}>
                  {node.input.buttonLabel}
                </button>
              </div>
            )}

            {node.end && (
              <div style={{ display: "grid", gap: 8 }}>
                <a href={waLink} target="_blank" rel="noreferrer" style={styles.primaryLink}>
                  Hablar con un asesor por WhatsApp
                </a>

                <div style={styles.mini}>
                  <div>
                    <b>Dirección:</b> {COMPANY.address}
                  </div>
                  <div>
                    <b>Horario:</b> {COMPANY.hours}
                  </div>
                  <div>
                    <b>Tel:</b> +{COMPANY.phones[0]} / +{COMPANY.phones[1]}
                  </div>
                  <div>
                    <b>Correo:</b> {COMPANY.email}
                  </div>
                </div>

                <button style={styles.secondary} onClick={() => setNodeId("start")}>
                  Ver otras opciones
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  fab: {
    position: "fixed",
    right: 20,
    bottom: 20,
    zIndex: 9999,
    border: "none",
    borderRadius: 999,
    width: 54,
    height: 54,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontWeight: 900,
    boxShadow: "0 10px 26px rgba(0,0,0,.18)",
    transition: "transform 120ms ease, box-shadow 120ms ease",
  },
  panel: {
    position: "fixed",
    right: 20,
    bottom: 84,
    width: 350,
    maxWidth: "calc(100vw - 40px)",
    height: 470,
    maxHeight: "calc(100vh - 140px)",
    zIndex: 9999,
    background: "#fff",
    border: "1px solid rgba(0,0,0,.08)",
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 16px 44px rgba(0,0,0,.18)",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    padding: 12,
    borderBottom: "1px solid rgba(0,0,0,.06)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: `linear-gradient(180deg, rgba(46,185,255,.18) 0%, rgba(46,185,255,.06) 100%)`,
  },
  resetBtn: {
    border: "1px solid rgba(0,0,0,.12)",
    background: "#fff",
    borderRadius: 10,
    padding: "8px 10px",
    cursor: "pointer",
    fontSize: 12,
    fontWeight: 800,
  },
  body: {
    padding: 12,
    flex: 1,
    overflowY: "auto",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  msg: {
    padding: "10px 12px",
    borderRadius: 14,
    fontSize: 14,
    lineHeight: 1.25,
    maxWidth: "88%",
    whiteSpace: "pre-wrap",
  },
  msgBot: {
    background: "rgba(0,0,0,.06)",
    alignSelf: "flex-start",
    border: "1px solid rgba(0,0,0,.06)",
  },
  msgUser: {
    background: BRAND,
    color: "#001018",
    alignSelf: "flex-end",
    border: "1px solid rgba(0,0,0,.06)",
    fontWeight: 700,
  },

  actions: {
    padding: 12,
    borderTop: "1px solid rgba(0,0,0,.06)",
    background: "rgba(0,0,0,.02)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 8,
  },
  btn: {
    border: "1px solid rgba(0,0,0,.12)",
    background: "#fff",
    borderRadius: 12,
    padding: "10px 10px",
    cursor: "pointer",
    fontWeight: 800,
    textAlign: "center",
    transition: "transform 120ms ease, box-shadow 120ms ease",
    boxShadow: "0 1px 0 rgba(0,0,0,.04)",
  },
  input: {
    border: "1px solid rgba(0,0,0,.12)",
    borderRadius: 12,
    padding: "10px 12px",
    outline: "none",
  },
  primary: {
    border: "none",
    borderRadius: 12,
    padding: "12px 10px",
    cursor: "pointer",
    fontWeight: 900,
    background: BRAND,
    color: "#001018",
  },
  primaryLink: {
    display: "block",
    textAlign: "center",
    borderRadius: 12,
    padding: "12px 10px",
    background: BRAND,
    color: "#001018",
    textDecoration: "none",
    fontWeight: 900,
    border: "1px solid rgba(0,0,0,.10)",
  },
  secondary: {
    border: "1px solid rgba(0,0,0,.12)",
    borderRadius: 12,
    padding: "10px 10px",
    cursor: "pointer",
    fontWeight: 900,
    background: "#fff",
  },
  mini: {
    fontSize: 12,
    lineHeight: 1.3,
    color: "#111",
    background: "#fff",
    border: "1px solid rgba(0,0,0,.08)",
    borderRadius: 12,
    padding: 10,
  },
};
