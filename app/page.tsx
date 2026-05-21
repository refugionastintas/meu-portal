// @ts-nocheck
"use client";
import { useState } from "react";

const courses = [
  {
    id: 1,
    title: "Edição de Vídeo Profissional",
    category: "Vídeo",
    thumbnail: "🎬",
    lessons: 24,
    duration: "8h 30min",
    unlocked: true,
    progress: 65,
    description: "Do básico ao avançado em edição de vídeo com técnicas profissionais.",
    color: "#FF6B35",
    lessons_list: [
      { id: 1, title: "Introdução ao curso", duration: "12:30", done: true },
      { id: 2, title: "Interface e configurações", duration: "18:45", done: true },
      { id: 3, title: "Importando e organizando mídia", duration: "22:10", done: true },
      { id: 4, title: "Cortes e transições básicas", duration: "31:20", done: false },
      { id: 5, title: "Color grading essencial", duration: "28:55", done: false },
      { id: 6, title: "Áudio e mixagem", duration: "24:00", done: false },
      { id: 7, title: "Efeitos visuais", duration: "35:15", done: false },
      { id: 8, title: "Exportação e entrega final", duration: "19:40", done: false },
    ],
    attachments: [
      { name: "Guia de Color Grading.pdf", size: "2.4 MB" },
      { name: "Atalhos do Teclado.pdf", size: "512 KB" },
    ],
  },
  {
    id: 2,
    title: "Marketing Digital do Zero",
    category: "Marketing",
    thumbnail: "📈",
    lessons: 18,
    duration: "6h 15min",
    unlocked: true,
    progress: 20,
    description: "Estratégias comprovadas para crescer sua presença digital e vender mais.",
    color: "#00C896",
    lessons_list: [
      { id: 1, title: "Fundamentos do marketing digital", duration: "15:00", done: true },
      { id: 2, title: "Criando sua persona", duration: "20:30", done: false },
      { id: 3, title: "SEO na prática", duration: "33:45", done: false },
      { id: 4, title: "Tráfego pago — Meta Ads", duration: "41:20", done: false },
      { id: 5, title: "E-mail marketing que converte", duration: "27:10", done: false },
      { id: 6, title: "Métricas e análise de dados", duration: "29:55", done: false },
    ],
    attachments: [{ name: "Planilha de Métricas.pdf", size: "1.1 MB" }],
  },
  {
    id: 3,
    title: "Fotografia com Celular",
    category: "Foto",
    thumbnail: "📸",
    lessons: 12,
    duration: "4h 00min",
    unlocked: false,
    progress: 0,
    description: "Tire fotos incríveis sem câmera profissional — só com o seu smartphone.",
    color: "#A855F7",
    lessons_list: [],
    attachments: [],
  },
  {
    id: 4,
    title: "Copywriting que Vende",
    category: "Escrita",
    thumbnail: "✍️",
    lessons: 20,
    duration: "7h 10min",
    unlocked: false,
    progress: 0,
    description: "Escreva textos que convencem, engajam e transformam leitores em clientes.",
    color: "#F59E0B",
    lessons_list: [],
    attachments: [],
  },
  {
    id: 5,
    title: "Design no Canva",
    category: "Design",
    thumbnail: "🎨",
    lessons: 15,
    duration: "5h 20min",
    unlocked: false,
    progress: 0,
    description: "Crie peças visuais profissionais para redes sociais, apresentações e mais.",
    color: "#3B82F6",
    lessons_list: [],
    attachments: [],
  },
  {
    id: 6,
    title: "Podcast do Zero",
    category: "Áudio",
    thumbnail: "🎙️",
    lessons: 10,
    duration: "3h 45min",
    unlocked: false,
    progress: 0,
    description: "Lance seu podcast do zero e construa uma audiência fiel do seu nicho.",
    color: "#EC4899",
    lessons_list: [],
    attachments: [],
  },
];

const hotmartLinks = {
  3: "https://hotmart.com/produto/fotografia-celular",
  4: "https://hotmart.com/produto/copywriting",
  5: "https://hotmart.com/produto/design-canva",
  6: "https://hotmart.com/produto/podcast-zero",
};

export default function App() {
  const [view, setView] = useState("home");
  const [activeCourse, setActiveCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [newMaterial, setNewMaterial] = useState({ title: "", text: "", file: null });
  const [materials, setMaterials] = useState({});

  const openCourse = (course: any) => {
    if (!course.unlocked) return;
    setActiveCourse(course);
    setActiveLesson(course.lessons_list[0]);
    setView("course");
  };

  const handleAddMaterial = () => {
    if (!newMaterial.title.trim()) return;
    const key = `${activeCourse!.id}-${activeLesson.id}`;
    setMaterials((prev) => ({
      ...prev,
      [key]: [...(prev[key] || []), { ...newMaterial, id: Date.now() }],
    }));
    setNewMaterial({ title: "", text: "", file: null });
  };

  const lessonMaterials: any[] = activeCourse && activeLesson
    ? materials[`${activeCourse.id}-${activeLesson.id}`] || []
    : [];

  return (
    <div style={{ fontFamily: "'Sora', sans-serif", minHeight: "100vh", background: "#0D0D0D", color: "#F0EDE8" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Fraunces:ital,wght@0,300;0,600;1,300;1,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #1a1a1a; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; cursor: pointer; }
        .card-hover:hover { transform: translateY(-4px); }
        .lesson-item { transition: background 0.15s ease; cursor: pointer; border-radius: 8px; }
        .lesson-item:hover { background: rgba(255,255,255,0.06); }
        .lesson-item.active-lesson { background: rgba(255,255,255,0.1); }
        .btn-primary { transition: all 0.2s ease; cursor: pointer; border: none; }
        .btn-primary:hover { filter: brightness(1.15); transform: scale(1.02); }
        .lock-card { cursor: default; }
        .lock-card:hover { transform: none !important; }
        .tab-btn { transition: all 0.2s ease; cursor: pointer; background: none; border: none; }
        .progress-bar { transition: width 1s ease; }
        .fade-in { animation: fadeIn 0.4s ease forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        textarea:focus, input:focus { outline: none; }
      `}</style>

      {/* NAV */}
      <nav style={{ background: "#111", borderBottom: "1px solid #222", padding: "0 32px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {view === "course" && (
            <button onClick={() => setView("home")} className="btn-primary" style={{ color: "#888", fontSize: 13, display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "#1a1a1a", borderRadius: 8 }}>
              ← Voltar
            </button>
          )}
          <span style={{ fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 600, letterSpacing: "-0.5px" }}>
            <span style={{ color: "#FF6B35" }}>edu</span>portal
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 13, color: "#888" }}>Olá, João 👋</span>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg, #FF6B35, #F59E0B)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700 }}>J</div>
        </div>
      </nav>

      {/* HOME */}
      {view === "home" && (
        <div className="fade-in" style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 32px" }}>
          {/* Hero */}
          <div style={{ marginBottom: 48 }}>
            <p style={{ fontSize: 13, color: "#FF6B35", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Área de Membros</p>
            <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 44, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-1px", marginBottom: 16 }}>
              Seus cursos,<br /><span style={{ color: "#FF6B35", fontStyle: "italic" }}>seu ritmo.</span>
            </h1>
            <p style={{ color: "#888", fontSize: 15, maxWidth: 480 }}>Acesse o que você comprou, descubra o que ainda falta e continue evoluindo.</p>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 16, marginBottom: 48, flexWrap: "wrap" }}>
            {[
              { label: "Cursos liberados", value: courses.filter(c => c.unlocked).length, color: "#FF6B35" },
              { label: "Aulas concluídas", value: courses.flatMap(c => c.lessons_list).filter(l => l.done).length, color: "#00C896" },
              { label: "Cursos disponíveis", value: courses.length, color: "#A855F7" },
            ].map((s: any, i: number) => (
              <div key={i} style={{ background: "#161616", border: "1px solid #222", borderRadius: 12, padding: "20px 28px", flex: "1 1 140px" }}>
                <div style={{ fontSize: 32, fontWeight: 800, color: s.color, fontFamily: "'Fraunces', serif" }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Section: unlocked */}
          <div style={{ marginBottom: 48 }}>
            <h2 style={{ fontSize: 13, fontWeight: 600, color: "#888", letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>Meus cursos</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
              {courses.filter(c => c.unlocked).map(course => (
                <div key={course.id} className="card-hover" onClick={() => openCourse(course)}
                  style={{ background: "#161616", border: "1px solid #222", borderRadius: 16, overflow: "hidden", position: "relative" }}>
                  <div style={{ height: 120, background: `linear-gradient(135deg, ${course.color}22, ${course.color}44)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, borderBottom: "1px solid #222", position: "relative" }}>
                    {course.thumbnail}
                    <span style={{ position: "absolute", top: 12, right: 12, background: "#00C896", color: "#000", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 20, letterSpacing: 1 }}>LIBERADO</span>
                  </div>
                  <div style={{ padding: 20 }}>
                    <span style={{ fontSize: 10, color: course.color, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>{course.category}</span>
                    <h3 style={{ fontSize: 16, fontWeight: 700, marginTop: 6, marginBottom: 8, lineHeight: 1.3 }}>{course.title}</h3>
                    <p style={{ fontSize: 12, color: "#666", lineHeight: 1.5, marginBottom: 16 }}>{course.description}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#555", marginBottom: 12 }}>
                      <span>📚 {course.lessons} aulas</span>
                      <span>⏱ {course.duration}</span>
                    </div>
                    <div style={{ background: "#222", borderRadius: 4, height: 4, overflow: "hidden" }}>
                      <div className="progress-bar" style={{ height: "100%", width: `${course.progress}%`, background: `linear-gradient(90deg, ${course.color}, ${course.color}aa)`, borderRadius: 4 }} />
                    </div>
                    <div style={{ fontSize: 11, color: "#555", marginTop: 6 }}>{course.progress}% concluído</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: locked */}
          <div>
            <h2 style={{ fontSize: 13, fontWeight: 600, color: "#888", letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>Disponíveis para compra</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
              {courses.filter(c => !c.unlocked).map(course => (
                <div key={course.id} className="card-hover lock-card"
                  style={{ background: "#141414", border: "1px solid #1e1e1e", borderRadius: 16, overflow: "hidden", opacity: 0.75 }}>
                  <div style={{ height: 120, background: `linear-gradient(135deg, #1a1a1a, #222)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, borderBottom: "1px solid #1e1e1e", position: "relative", filter: "grayscale(1)" }}>
                    {course.thumbnail}
                    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🔒</div>
                  </div>
                  <div style={{ padding: 20 }}>
                    <span style={{ fontSize: 10, color: "#555", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>{course.category}</span>
                    <h3 style={{ fontSize: 16, fontWeight: 700, marginTop: 6, marginBottom: 8, color: "#aaa", lineHeight: 1.3 }}>{course.title}</h3>
                    <p style={{ fontSize: 12, color: "#555", lineHeight: 1.5, marginBottom: 16 }}>{course.description}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#444", marginBottom: 16 }}>
                      <span>📚 {course.lessons} aulas</span>
                      <span>⏱ {course.duration}</span>
                    </div>
                    <a href={hotmartLinks[course.id]} target="_blank" rel="noreferrer"
                      style={{ display: "block", textAlign: "center", background: `linear-gradient(135deg, ${course.color}, ${course.color}cc)`, color: "#fff", padding: "10px 16px", borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: "none", transition: "filter 0.2s" }}
                      onMouseEnter={e => e.target.style.filter = "brightness(1.15)"}
                      onMouseLeave={e => e.target.style.filter = "brightness(1)"}>
                      Quero este curso →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* COURSE VIEW */}
      {view === "course" && activeCourse && (
        <div className="fade-in" style={{ display: "flex", height: "calc(100vh - 60px)" }}>

          {/* Sidebar */}
          <div style={{ width: 300, minWidth: 300, background: "#111", borderRight: "1px solid #1e1e1e", overflowY: "auto", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "24px 20px", borderBottom: "1px solid #1e1e1e" }}>
              <span style={{ fontSize: 10, color: activeCourse.color, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>{activeCourse.category}</span>
              <h2 style={{ fontSize: 15, fontWeight: 700, marginTop: 6, lineHeight: 1.4 }}>{activeCourse.title}</h2>
              <div style={{ background: "#1a1a1a", borderRadius: 4, height: 3, overflow: "hidden", marginTop: 12 }}>
                <div style={{ height: "100%", width: `${activeCourse.progress}%`, background: activeCourse.color, borderRadius: 4 }} />
              </div>
              <div style={{ fontSize: 11, color: "#555", marginTop: 5 }}>{activeCourse.progress}% concluído</div>
            </div>

            <div style={{ padding: "16px 12px", flex: 1 }}>
              <p style={{ fontSize: 10, color: "#555", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12, paddingLeft: 8 }}>Aulas</p>
              {activeCourse.lessons_list.map((lesson: any, idx: number) => (
                <div key={lesson.id}
                  className={`lesson-item ${activeLesson?.id === lesson.id ? "active-lesson" : ""}`}
                  onClick={() => setActiveLesson(lesson)}
                  style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, marginBottom: 2 }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: lesson.done ? activeCourse.color : "#222", border: `1px solid ${lesson.done ? activeCourse.color : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0, color: lesson.done ? "#000" : "#555" }}>
                    {lesson.done ? "✓" : idx + 1}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: activeLesson?.id === lesson.id ? 600 : 400, color: activeLesson?.id === lesson.id ? "#F0EDE8" : "#aaa", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lesson.title}</p>
                    <p style={{ fontSize: 11, color: "#555", marginTop: 2 }}>{lesson.duration}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Attachments */}
            {activeCourse.attachments.length > 0 && (
              <div style={{ padding: "16px 12px", borderTop: "1px solid #1e1e1e" }}>
                <p style={{ fontSize: 10, color: "#555", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12, paddingLeft: 8 }}>Material do Curso</p>
                {activeCourse.attachments.map((att: any, i: number) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", background: "#161616", borderRadius: 8, marginBottom: 8, cursor: "pointer" }}>
                    <span style={{ fontSize: 18 }}>📄</span>
                    <div>
                      <p style={{ fontSize: 12, fontWeight: 500 }}>{att.name}</p>
                      <p style={{ fontSize: 11, color: "#555" }}>{att.size}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Main content */}
          <div style={{ flex: 1, overflowY: "auto", background: "#0D0D0D" }}>
            <div style={{ maxWidth: 900, margin: "0 auto", padding: "36px 40px" }}>

              {/* Lesson title */}
              <div style={{ marginBottom: 24 }}>
                <p style={{ fontSize: 11, color: "#555", marginBottom: 8 }}>
                  Aula {activeCourse.lessons_list.findIndex(l => l.id === activeLesson?.id) + 1} de {activeCourse.lessons_list.length}
                </p>
                <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 30, fontWeight: 600, letterSpacing: "-0.5px", lineHeight: 1.2 }}>
                  {activeLesson?.title}
                </h1>
              </div>

              {/* Video player placeholder */}
              <div style={{ width: "100%", aspectRatio: "16/9", background: "#161616", borderRadius: 16, border: "1px solid #222", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginBottom: 32, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at center, ${activeCourse.color}15 0%, transparent 70%)` }} />
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: `${activeCourse.color}22`, border: `2px solid ${activeCourse.color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 16, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${activeCourse.color}44`; e.currentTarget.style.transform = "scale(1.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = `${activeCourse.color}22`; e.currentTarget.style.transform = "scale(1)"; }}>
                  ▶
                </div>
                <p style={{ color: "#555", fontSize: 13 }}>Vídeo será incorporado aqui (Bunny.net)</p>
                <p style={{ color: "#444", fontSize: 11, marginTop: 4 }}>{activeLesson?.title} · {activeLesson?.duration}</p>
              </div>

              {/* Navigation buttons */}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 40 }}>
                <button className="btn-primary"
                  onClick={() => { const idx = activeCourse.lessons_list.findIndex(l => l.id === activeLesson?.id); if (idx > 0) setActiveLesson(activeCourse.lessons_list[idx - 1]); }}
                  style={{ padding: "10px 20px", background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 8, color: "#aaa", fontSize: 13 }}>
                  ← Aula anterior
                </button>
                <button className="btn-primary"
                  onClick={() => { const idx = activeCourse.lessons_list.findIndex(l => l.id === activeLesson?.id); if (idx < activeCourse.lessons_list.length - 1) setActiveLesson(activeCourse.lessons_list[idx + 1]); }}
                  style={{ padding: "10px 20px", background: activeCourse.color, borderRadius: 8, color: "#000", fontSize: 13, fontWeight: 700 }}>
                  Próxima aula →
                </button>
              </div>

              {/* Add material section */}
              <div style={{ borderTop: "1px solid #1e1e1e", paddingTop: 32, marginBottom: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>📎 Material de apoio desta aula</h3>

                {/* Existing materials */}
                {lessonMaterials.length > 0 && (
                  <div style={{ marginBottom: 24 }}>
                    {lessonMaterials.map((mat: any) => (
                      <div key={mat.id} style={{ background: "#161616", border: "1px solid #222", borderRadius: 12, padding: "16px 20px", marginBottom: 12 }}>
                        <p style={{ fontWeight: 600, marginBottom: 6, fontSize: 14 }}>{mat.title}</p>
                        {mat.text && <p style={{ color: "#888", fontSize: 13, lineHeight: 1.6 }}>{mat.text}</p>}
                        {mat.file && <p style={{ color: activeCourse.color, fontSize: 12, marginTop: 8 }}>📄 {mat.file.name}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {/* Add new */}
                <div style={{ background: "#131313", border: "1px dashed #2a2a2a", borderRadius: 12, padding: 24 }}>
                  <p style={{ fontSize: 12, color: "#555", marginBottom: 16, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>Adicionar material</p>
                  <input
                    placeholder="Título do material..."
                    value={newMaterial.title}
                    onChange={e => setNewMaterial(p => ({ ...p, title: e.target.value }))}
                    style={{ width: "100%", background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 8, padding: "10px 14px", color: "#F0EDE8", fontSize: 14, marginBottom: 12, fontFamily: "'Sora', sans-serif" }}
                  />
                  <textarea
                    placeholder="Descrição ou texto de apoio para os alunos..."
                    value={newMaterial.text}
                    onChange={e => setNewMaterial(p => ({ ...p, text: e.target.value }))}
                    rows={4}
                    style={{ width: "100%", background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 8, padding: "10px 14px", color: "#F0EDE8", fontSize: 14, marginBottom: 12, resize: "vertical", fontFamily: "'Sora', sans-serif", lineHeight: 1.6 }}
                  />
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <label style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 16px", background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 8, cursor: "pointer", fontSize: 13, color: "#aaa" }}>
                      📁 {newMaterial.file ? newMaterial.file.name : "Anexar PDF"}
                      <input type="file" accept=".pdf" style={{ display: "none" }} onChange={e => setNewMaterial(p => ({ ...p, file: e.target.files[0] || null }))} />
                    </label>
                    {newMaterial.file && <span style={{ fontSize: 11, color: "#555" }}>{(newMaterial.file.size / 1024).toFixed(0)} KB</span>}
                  </div>
                  <button className="btn-primary" onClick={handleAddMaterial}
                    style={{ padding: "10px 24px", background: activeCourse.color, borderRadius: 8, color: "#000", fontSize: 13, fontWeight: 700 }}>
                    Salvar material
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
