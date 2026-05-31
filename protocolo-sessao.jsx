import { useState } from "react";

const steps = [
  {
    id: 1,
    phase: "INÍCIO",
    title: "Coleta de Dados do Cliente",
    color: "#1a1a2e",
    accent: "#e94560",
    icon: "👤",
    fields: [
      { label: "Nome", type: "input" },
      { label: "Profissão", type: "input" },
      { label: "Idade", type: "input" },
      { label: "Outras informações", type: "textarea" },
      { label: "Pistas do inconsciente (palavras, frases, metáforas repetidas)", type: "textarea" },
      { label: "Objetivo da sessão / Queixa principal", type: "textarea" },
    ],
  },
  {
    id: 2,
    phase: "MAPEAMENTO",
    title: "Linha do Sofrimento",
    color: "#16213e",
    accent: "#f5a623",
    icon: "📊",
    checklist: [
      "Verificar padrão de repetição de acontecimentos na linha de vida",
      "Anotar idade atual do cliente",
      "Calcular metade da idade (÷ 2) → buscar padrão",
      "Identificar o ano de ORIGEM do problema",
      "Identificar o ano em que o problema SE MANIFESTOU",
      "Verificar relação com linha de antepassados",
    ],
    fields: [
      { label: "Idade atual", type: "input" },
      { label: "Metade da idade (÷2)", type: "input" },
      { label: "Ano de origem do problema", type: "input" },
      { label: "Ano de manifestação do problema", type: "input" },
      { label: "Relação com antepassados?", type: "input" },
    ],
  },
  {
    id: 3,
    phase: "ANÁLISE",
    title: "Análise Inicial — Teste de Lado e Símbolos",
    color: "#0f3460",
    accent: "#00b4d8",
    icon: "🔬",
    blocks: [
      {
        subtitle: "1. Teste de Lado",
        items: [
          "Testar lado DIREITO vs ESQUERDO — qual interage melhor",
          "Presencial ou online: pedir para mudar de lado e observar respostas",
        ],
      },
      {
        subtitle: "2. Análise Simbólica",
        items: [
          "🔺 Triângulo = MÃE",
          "▌ Haste = PAI",
          "⭕ Círculo = SI MESMO",
          "Movimento: Frente / Trás / Não reage (Sim / Não / Aceita / Rejeita)",
          "Dois símbolos para frente → Qual gosta mais?",
          "Bipolar: mesmo símbolo penaliza E gratifica → atribui aos dois pais",
        ],
      },
      {
        subtitle: "3. Personalidade",
        items: [
          "PARENTAL → círculo para frente ou parado",
          "EGO → círculo para trás",
        ],
      },
      {
        subtitle: "4. Distonia",
        items: [
          "SER = Sons ritmados — não aceita proxêmica",
          "TER = Sons melódicos",
        ],
      },
      {
        subtitle: "5. Ego Base / Ego Alterado",
        items: [
          "EGO BASE (comunicação complementar): Homem → frente com HASTE | Mulher → frente com TRIÂNGULO",
          "EGO ALTERADO (comunicação simétrica): Homem → frente com TRIÂNGULO | Mulher → frente com HASTE",
        ],
      },
    ],
    tableNote: "⚠️ Consultar Quadros TAP (Tabelas 1P e 1E) para classificação final do tipo de personalidade",
  },
  {
    id: 4,
    phase: "DIAGNÓSTICO",
    title: "Direcionamento do Inconsciente",
    color: "#1a1a2e",
    accent: "#9b59b6",
    icon: "🎯",
    script: '"CARO INCONSCIENTE, VAMOS VERIFICAR A QUEM, ENTRE O PAI, A MÃE E ELE MESMO, ATRIBUI INSTINTIVAMENTE A CAUSA DO PROBLEMA:"',
    checklist: [
      "A SI MESMO? (ele não foi capaz de intervir)",
      "A AMBOS OS PAIS?",
      "À MÃE?",
      "AO PAI?",
      "A NENHUM DOS DOIS?",
      "AOS OUTROS?",
    ],
  },
  {
    id: 5,
    phase: "DIAGNÓSTICO",
    title: "Ab-Reação e Vínculos",
    color: "#16213e",
    accent: "#e74c3c",
    icon: "🔍",
    blocks: [
      {
        subtitle: "Ab-Reação (problema patológico / de consciência)",
        items: [
          "Inconsciente, o (fulano) tem conflito com SI MESMO?",
          "Inconsciente, o (fulano) tem conflito com o DESTINO?",
          "Inconsciente, o (fulano) tem conflito com SI MESMO E com o DESTINO?",
        ],
      },
      {
        subtitle: "Vínculo em relação ao problema",
        items: [
          "1. Abandono?",
          "2. Síndrome ansioso-depressiva?",
          "3. Síndrome da desestima?",
          "4. Síndrome persecutória?",
          "5. Medo do arrependimento? (somente no patológico)",
          "→ Se mais de um: qual se sobressai?",
        ],
      },
    ],
  },
  {
    id: 6,
    phase: "MAPEAMENTO",
    title: "Caracterização e Pontos Distônicos",
    color: "#0f3460",
    accent: "#2ecc71",
    icon: "🗺️",
    blocks: [
      {
        subtitle: "Repercussão do problema (onde repercutiu?)",
        items: [
          "SONHO? Sim ou Não",
          "LIBERDADE? Sim ou Não",
          "CONSCIÊNCIA? Sim ou Não",
          "→ Qual dos 3 deseja tratar hoje?",
        ],
      },
      {
        subtitle: "Classificação",
        items: [
          "HIPODINÂMICO = problema de liberdade ou sonho",
          "INTERATIVO = problema de liberdade ou sonho",
          "PATOLÓGICO = problema de consciência",
        ],
      },
      {
        subtitle: "Áreas Emocionais Distônicas (Atos Analógicos)",
        items: [
          "1. Família de origem",
          "2. Relacionamentos sentimentais / afetivos",
          "3. Relacionamentos sexuais",
          "4. Auto-realização (trabalho, hobbies, criatividade…)",
          "5. Distúrbios (ansiedade, pânico, medo, depressão…) ou do comportamento",
        ],
      },
    ],
  },
  {
    id: 7,
    phase: "TRANSE",
    title: "Testemunha, Justificativa e Nível",
    color: "#1a1a2e",
    accent: "#f39c12",
    icon: "🧩",
    checklist: [
      "Inconsciente, tem TESTEMUNHA?",
      "→ Homem ou Mulher?",
      "→ Testemunha é ANTAGONISTA (opositor) ou OBJETO DE DESEJO?",
      "→ Justifica (perdoa) a testemunha? Sim ou Não",
      "Inconsciente, o fulano JUSTIFICA (perdoa) A SI MESMO?",
      "→ Queria justificar?",
      "⚠️ Sempre finalizar justificando / perdoando a si mesmo",
    ],
    blocks: [
      {
        subtitle: "Nível do Problema",
        items: [
          "Esse problema está no nível EMOCIONAL?",
          "Esse problema está no nível INSTINTUAL?",
        ],
      },
    ],
  },
  {
    id: 8,
    phase: "TRANSE",
    title: "Antefato, Fato e Meta-Antefato",
    color: "#16213e",
    accent: "#1abc9c",
    icon: "⏳",
    checklist: [
      "Verificar antefato, fato e se tem meta-antefato",
      "Inconsciente, o antefato está ABAIXO DE 10 ANOS de idade?",
      "→ Perguntas binárias (sim/não) até encontrar a idade exata do antefato",
      "Verificar as idades de cada evento na linha de sofrimento",
      "Inconsciente, o que deseja descarregar primeiro? (antefato / fato / meta-antefato)",
    ],
    note: "⚠️ Se não aceitar descarregar → fazer CONTRATO ANALÓGICO → penalizar (estímulos)\nPode começar a celebrar → penaliza para descarregar (utilize o símbolo penalizante: toques, sons e tudo que envolve aquele símbolo)\nDar comando para abrir os olhos SOMENTE depois de acabar de descarregar",
  },
  {
    id: 9,
    phase: "ENCERRAMENTO",
    title: "Profecia Parental e Reestruturação",
    color: "#0f3460",
    accent: "#e94560",
    icon: "🔄",
    blocks: [
      {
        subtitle: "Profecia Parental",
        items: [
          "Inconsciente, tem PROFECIA PARENTAL?",
          "SIM → ir para o campo da profecia parental",
          "NÃO → seguir para reestruturação",
        ],
      },
      {
        subtitle: "Contrato de Transe",
        items: [
          "Fazer contrato com o inconsciente para ir ao nível de transe adequado",
          "→ Nível de Transe EMOCIONAL?",
          "→ Transe INSTINTUAL?",
          "Contrato para baixar o nível do problema (gradiente adequado para obter energia positiva)",
        ],
      },
      {
        subtitle: "Reestruturação Final",
        items: [
          "Reestruturação (adaptação)",
          "→ Pode utilizar ponto de luz para ir onde existe compreensão",
        ],
      },
    ],
  },
];

const TAP_EGO = [
  { tipo: "1E", polar: "Monopolar", dist: "SER", conf: "Pai ▌", ap: "🔺", sexo: "M", estrut: "Alterado", ego: "Fêmea" },
  { tipo: "2E", polar: "Monopolar", dist: "SER", conf: "Pai ▌", ap: "▌", sexo: "F", estrut: "Base", ego: "Fêmea" },
  { tipo: "3E", polar: "Monopolar", dist: "SER", conf: "Mãe 🔺", ap: "▌", sexo: "M", estrut: "Base", ego: "Macho" },
  { tipo: "4E", polar: "Monopolar", dist: "SER", conf: "Mãe 🔺", ap: "▌", sexo: "F", estrut: "Alterada", ego: "Macho" },
  { tipo: "5E", polar: "Bipolar", dist: "TER", conf: "Pai ▌", ap: "🔺", sexo: "M", estrut: "Alterado", ego: "Fêmea" },
  { tipo: "6E", polar: "Bipolar", dist: "TER", conf: "Pai ▌", ap: "🔺", sexo: "F", estrut: "Base", ego: "Fêmea" },
  { tipo: "7E", polar: "Bipolar", dist: "TER", conf: "Mãe 🔺▌", ap: "▌", sexo: "M", estrut: "Base", ego: "Macho" },
  { tipo: "8E", polar: "Bipolar", dist: "TER", conf: "Mãe 🔺▌", ap: "🔺", sexo: "F", estrut: "Alterada", ego: "Macho" },
];

const TAP_PARENTAL = [
  { tipo: "1P", conf: "Pai ▌", sexo: "M", ap: "⭕", dist: "SER", estrut: "Base" },
  { tipo: "2P", conf: "Pai ▌", sexo: "M", ap: "🔺", dist: "TER", estrut: "Alterado" },
  { tipo: "3P", conf: "Pai ▌", sexo: "F", ap: "⭕", dist: "SER", estrut: "Alterada" },
  { tipo: "4P", conf: "Pai ▌", sexo: "F", ap: "🔺", dist: "TER", estrut: "Base" },
  { tipo: "5P", conf: "Mãe 🔺", sexo: "M", ap: "⭕", dist: "SER", estrut: "Alterado" },
  { tipo: "6P", conf: "Mãe 🔺", sexo: "M", ap: "▌", dist: "TER", estrut: "Base" },
  { tipo: "7P", conf: "Mãe 🔺", sexo: "F", ap: "⭕", dist: "SER", estrut: "Base" },
  { tipo: "8P", conf: "Mãe 🔺", sexo: "F", ap: "▌", dist: "TER", estrut: "Alterada" },
];

export default function Protocolo() {
  const [activeStep, setActiveStep] = useState(0);
  const [checked, setChecked] = useState({});
  const [notes, setNotes] = useState({});
  const [showTAP, setShowTAP] = useState(false);
  const [tapType, setTapType] = useState("ego");

  const step = steps[activeStep];

  const toggleCheck = (key) => setChecked((p) => ({ ...p, [key]: !p[key] }));
  const handleNote = (key, val) => setNotes((p) => ({ ...p, [key]: val }));

  const phaseColors = {
    "INÍCIO": "#e94560",
    "MAPEAMENTO": "#f5a623",
    "ANÁLISE": "#00b4d8",
    "DIAGNÓSTICO": "#9b59b6",
    "TRANSE": "#f39c12",
    "ENCERRAMENTO": "#2ecc71",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d0d1a",
      fontFamily: "'Georgia', serif",
      color: "#e8e8f0",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        borderBottom: "2px solid #e94560",
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "10px",
      }}>
        <div>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#e94560", textTransform: "uppercase", marginBottom: "2px" }}>
            Protocolo de Sessão
          </div>
          <div style={{ fontSize: "18px", fontWeight: "bold", color: "#fff" }}>
            Planejamento de Conteúdo Inconsciente
          </div>
        </div>
        <button
          onClick={() => setShowTAP(!showTAP)}
          style={{
            background: showTAP ? "#e94560" : "transparent",
            border: "1px solid #e94560",
            color: showTAP ? "#fff" : "#e94560",
            padding: "8px 16px",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "12px",
            letterSpacing: "1px",
          }}
        >
          {showTAP ? "✕ Fechar TAP" : "📋 Ver Tabelas TAP"}
        </button>
      </div>

      {/* TAP Modal */}
      {showTAP && (
        <div style={{
          background: "#12122a",
          border: "1px solid #333",
          margin: "12px 16px",
          borderRadius: "8px",
          padding: "16px",
        }}>
          <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
            {["ego", "parental"].map(t => (
              <button key={t} onClick={() => setTapType(t)} style={{
                padding: "6px 14px",
                borderRadius: "4px",
                border: "none",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "bold",
                background: tapType === t ? "#e94560" : "#222",
                color: "#fff",
              }}>
                {t === "ego" ? "Tabela EGO (1E–8E)" : "Tabela PARENTAL (1P–8P)"}
              </button>
            ))}
          </div>

          <div style={{ overflowX: "auto" }}>
            {tapType === "ego" ? (
              <>
                <div style={{ fontSize: "11px", color: "#aaa", marginBottom: "8px" }}>
                  <b style={{ color: "#f5a623" }}>Regras EGO:</b> Círculo atrás = EGO | Triângulo+Haste com UMA resposta = MONOPOLAR/SER | com DUAS = BIPOLAR/TER | Vai frente igual ao sexo = BASE | oposto = ALTERADO
                </div>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
                  <thead>
                    <tr style={{ background: "#1a1a2e" }}>
                      {["Tipo","Polaridade","Distonia","Ex.Conf.","A.P","Sexo","Estrutura","Ego"].map(h => (
                        <th key={h} style={{ padding: "6px 10px", border: "1px solid #333", color: "#e94560", textAlign: "center" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TAP_EGO.map((r, i) => (
                      <tr key={i} style={{ background: i % 2 === 0 ? "#111128" : "#0d0d1a" }}>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center", fontWeight: "bold", color: "#00b4d8" }}>{r.tipo}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center" }}>{r.polar}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center", color: r.dist === "SER" ? "#f5a623" : "#2ecc71" }}>{r.dist}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center" }}>{r.conf}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center", fontSize: "16px" }}>{r.ap}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center" }}>{r.sexo}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center", color: r.estrut.includes("Alter") ? "#e94560" : "#2ecc71" }}>{r.estrut}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center" }}>{r.ego}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <>
                <div style={{ fontSize: "11px", color: "#aaa", marginBottom: "8px" }}>
                  <b style={{ color: "#f5a623" }}>Regras PARENTAL:</b> Círculo frente = PARENTAL do SER | Círculo não reage = PARENTAL do TER | SER → ver o que vai atrás, igual ao sexo = BASE, oposto = ALTERADO | TER → ver o que vai à frente, igual ao sexo = BASE, oposto = ALTERADO
                </div>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
                  <thead>
                    <tr style={{ background: "#1a1a2e" }}>
                      {["Tipo","Conf.","Sexo","A.P","Distonia","Estrutura"].map(h => (
                        <th key={h} style={{ padding: "6px 10px", border: "1px solid #333", color: "#e94560", textAlign: "center" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TAP_PARENTAL.map((r, i) => (
                      <tr key={i} style={{ background: i % 2 === 0 ? "#111128" : "#0d0d1a" }}>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center", fontWeight: "bold", color: "#00b4d8" }}>{r.tipo}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center" }}>{r.conf}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center" }}>{r.sexo}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center", fontSize: "16px" }}>{r.ap}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center", color: r.dist === "SER" ? "#f5a623" : "#2ecc71" }}>{r.dist}</td>
                        <td style={{ padding: "5px 10px", border: "1px solid #222", textAlign: "center", color: r.estrut.includes("Alter") ? "#e94560" : "#2ecc71" }}>{r.estrut}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
        </div>
      )}

      {/* Step Navigator */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        padding: "12px 16px",
        gap: "6px",
        background: "#0d0d1a",
        borderBottom: "1px solid #222",
        scrollbarWidth: "none",
      }}>
        {steps.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setActiveStep(i)}
            style={{
              flexShrink: 0,
              padding: "6px 12px",
              borderRadius: "20px",
              border: activeStep === i ? `2px solid ${s.accent}` : "1px solid #333",
              background: activeStep === i ? s.accent + "22" : "transparent",
              color: activeStep === i ? s.accent : "#888",
              cursor: "pointer",
              fontSize: "11px",
              fontWeight: activeStep === i ? "bold" : "normal",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}
          >
            {s.icon} {s.id}. {s.title.split("—")[0].substring(0, 22)}{s.title.length > 22 ? "…" : ""}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "16px", maxWidth: "800px", margin: "0 auto", width: "100%" }}>
        {/* Step Header */}
        <div style={{
          background: `linear-gradient(135deg, ${step.color} 0%, #0d0d1a 100%)`,
          border: `1px solid ${step.accent}44`,
          borderLeft: `4px solid ${step.accent}`,
          borderRadius: "8px",
          padding: "16px 20px",
          marginBottom: "16px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "28px" }}>{step.icon}</span>
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: step.accent, textTransform: "uppercase" }}>
                ETAPA {step.id} DE {steps.length} · {step.phase}
              </div>
              <div style={{ fontSize: "20px", fontWeight: "bold", color: "#fff" }}>{step.title}</div>
            </div>
          </div>
          {/* Progress */}
          <div style={{ marginTop: "12px", background: "#1a1a2e", borderRadius: "10px", height: "4px" }}>
            <div style={{
              height: "4px",
              borderRadius: "10px",
              background: step.accent,
              width: `${((activeStep + 1) / steps.length) * 100}%`,
              transition: "width 0.4s ease",
            }} />
          </div>
        </div>

        {/* Script highlight */}
        {step.script && (
          <div style={{
            background: "#1a0a2e",
            border: `1px solid ${step.accent}`,
            borderRadius: "8px",
            padding: "14px 16px",
            marginBottom: "14px",
            fontStyle: "italic",
            color: "#ddd",
            fontSize: "13px",
            lineHeight: "1.6",
          }}>
            💬 {step.script}
          </div>
        )}

        {/* Fields */}
        {step.fields && (
          <div style={{ marginBottom: "14px" }}>
            {step.fields.map((f, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <label style={{ fontSize: "11px", color: step.accent, letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "4px" }}>
                  {f.label}
                </label>
                {f.type === "textarea" ? (
                  <textarea
                    value={notes[`f-${step.id}-${i}`] || ""}
                    onChange={(e) => handleNote(`f-${step.id}-${i}`, e.target.value)}
                    rows={2}
                    style={{
                      width: "100%",
                      background: "#111128",
                      border: "1px solid #333",
                      borderRadius: "4px",
                      padding: "8px 10px",
                      color: "#e8e8f0",
                      fontSize: "13px",
                      resize: "vertical",
                      boxSizing: "border-box",
                    }}
                  />
                ) : (
                  <input
                    value={notes[`f-${step.id}-${i}`] || ""}
                    onChange={(e) => handleNote(`f-${step.id}-${i}`, e.target.value)}
                    style={{
                      width: "100%",
                      background: "#111128",
                      border: "1px solid #333",
                      borderRadius: "4px",
                      padding: "8px 10px",
                      color: "#e8e8f0",
                      fontSize: "13px",
                      boxSizing: "border-box",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Checklist */}
        {step.checklist && (
          <div style={{
            background: "#111128",
            border: "1px solid #222",
            borderRadius: "8px",
            padding: "14px",
            marginBottom: "14px",
          }}>
            {step.checklist.map((item, i) => {
              const key = `chk-${step.id}-${i}`;
              return (
                <div
                  key={i}
                  onClick={() => toggleCheck(key)}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    padding: "8px 0",
                    borderBottom: i < step.checklist.length - 1 ? "1px solid #1a1a2e" : "none",
                    cursor: "pointer",
                    opacity: checked[key] ? 0.5 : 1,
                    transition: "opacity 0.2s",
                  }}
                >
                  <div style={{
                    width: "20px",
                    height: "20px",
                    border: `2px solid ${step.accent}`,
                    borderRadius: "4px",
                    background: checked[key] ? step.accent : "transparent",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "1px",
                  }}>
                    {checked[key] && <span style={{ color: "#fff", fontSize: "12px" }}>✓</span>}
                  </div>
                  <span style={{
                    fontSize: "13px",
                    lineHeight: "1.5",
                    textDecoration: checked[key] ? "line-through" : "none",
                    color: checked[key] ? "#555" : "#ddd",
                  }}>
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Blocks */}
        {step.blocks && step.blocks.map((block, bi) => (
          <div key={bi} style={{
            background: "#111128",
            border: `1px solid ${step.accent}33`,
            borderRadius: "8px",
            padding: "14px",
            marginBottom: "10px",
          }}>
            <div style={{
              fontSize: "11px",
              letterSpacing: "2px",
              color: step.accent,
              textTransform: "uppercase",
              marginBottom: "10px",
              fontWeight: "bold",
            }}>
              {block.subtitle}
            </div>
            {block.items.map((item, ii) => {
              const key = `blk-${step.id}-${bi}-${ii}`;
              return (
                <div
                  key={ii}
                  onClick={() => toggleCheck(key)}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    padding: "7px 0",
                    borderBottom: ii < block.items.length - 1 ? "1px solid #1a1a2e" : "none",
                    cursor: "pointer",
                    opacity: checked[key] ? 0.45 : 1,
                  }}
                >
                  <div style={{
                    width: "18px",
                    height: "18px",
                    border: `1px solid ${step.accent}88`,
                    borderRadius: "3px",
                    background: checked[key] ? step.accent : "transparent",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "2px",
                  }}>
                    {checked[key] && <span style={{ color: "#fff", fontSize: "11px" }}>✓</span>}
                  </div>
                  <span style={{
                    fontSize: "13px",
                    lineHeight: "1.5",
                    textDecoration: checked[key] ? "line-through" : "none",
                    color: checked[key] ? "#555" : "#ccc",
                  }}>
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        ))}

        {/* TAP Note */}
        {step.tableNote && (
          <div style={{
            background: "#1a1000",
            border: "1px solid #f5a62388",
            borderRadius: "6px",
            padding: "10px 14px",
            fontSize: "12px",
            color: "#f5a623",
            marginBottom: "12px",
          }}>
            {step.tableNote}
          </div>
        )}

        {/* Note block */}
        {step.note && (
          <div style={{
            background: "#001a10",
            border: "1px solid #2ecc7144",
            borderRadius: "6px",
            padding: "12px 14px",
            fontSize: "12px",
            color: "#2ecc71",
            lineHeight: "1.7",
            whiteSpace: "pre-line",
            marginBottom: "12px",
          }}>
            {step.note}
          </div>
        )}

        {/* Observations textarea */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontSize: "10px", color: "#555", letterSpacing: "2px", textTransform: "uppercase", display: "block", marginBottom: "4px" }}>
            Observações da etapa
          </label>
          <textarea
            value={notes[`obs-${step.id}`] || ""}
            onChange={(e) => handleNote(`obs-${step.id}`, e.target.value)}
            placeholder="Anotações livres…"
            rows={3}
            style={{
              width: "100%",
              background: "#0d0d1a",
              border: "1px solid #222",
              borderRadius: "4px",
              padding: "8px 10px",
              color: "#888",
              fontSize: "12px",
              resize: "vertical",
              boxSizing: "border-box",
              fontFamily: "Georgia, serif",
            }}
          />
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", gap: "10px", justifyContent: "space-between" }}>
          <button
            onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
            disabled={activeStep === 0}
            style={{
              flex: 1,
              padding: "12px",
              background: activeStep === 0 ? "#111" : "#1a1a2e",
              border: "1px solid #333",
              borderRadius: "6px",
              color: activeStep === 0 ? "#444" : "#aaa",
              cursor: activeStep === 0 ? "not-allowed" : "pointer",
              fontSize: "13px",
            }}
          >
            ← Anterior
          </button>
          <button
            onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
            disabled={activeStep === steps.length - 1}
            style={{
              flex: 2,
              padding: "12px",
              background: activeStep === steps.length - 1 ? "#111" : step.accent,
              border: "none",
              borderRadius: "6px",
              color: activeStep === steps.length - 1 ? "#444" : "#fff",
              cursor: activeStep === steps.length - 1 ? "not-allowed" : "pointer",
              fontSize: "13px",
              fontWeight: "bold",
            }}
          >
            Próxima Etapa →
          </button>
        </div>
      </div>
    </div>
  );
}
