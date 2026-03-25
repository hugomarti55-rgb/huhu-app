import { useState, useEffect } from "react";

// ─── DATOS ────────────────────────────────────────────────────────────────────
const PLANES = [
  {
    id: "plan500",
    nombre: "Plan Esencial",
    precio: "$500",
    color: "#C9A84C",
    link: "https://mpago.la/2qHuCt2",
    descripcion: "Acceso a materiales base y comunidad HUHU Team.",
    beneficios: ["Acceso a comunidad privada", "Material de inicio IA", "Soporte por WhatsApp"],
  },
  {
    id: "plan1000",
    nombre: "Plan Pro",
    precio: "$1,000",
    color: "#C9A84C",
    link: "https://mpago.la/18kWAL1",
    descripcion: "Curso completo de IA aplicada para negocios + mentorías.",
    beneficios: ["Todo el Plan Esencial", "Curso IA completo", "2 mentorías grupales/mes", "Certificado digital"],
    destacado: true,
  },
  {
    id: "plan1500",
    nombre: "Plan Elite",
    precio: "$1,500",
    color: "#C9A84C",
    link: "https://mpago.la/1oNSELs",
    descripcion: "Experiencia premium con mentoría 1 a 1 y entregables exclusivos.",
    beneficios: ["Todo el Plan Pro", "Mentoría 1 a 1 mensual", "Entregables exclusivos", "Acceso anticipado a contenido", "Canal VIP de WhatsApp"],
  },
];

const COLORES_PLAYERA = [
  { nombre: "Verde", hex: "#1a5c2e", imagen: "verde" },
  { nombre: "Blanco", hex: "#f0f0f0", imagen: "blanco" },
  { nombre: "Rojo", hex: "#c0392b", imagen: "rojo" },
  { nombre: "Negro/Dorado", hex: "#1a1a1a", imagen: "negro" },
];

const TALLAS = ["S", "M", "L", "XL", "XXL", "XXXL"];

// ─── WEBHOOK MAKE.COM ─────────────────────────────────────────────────────────
const WEBHOOK_URL = "https://hook.eu1.make.com/1klya24nfziw82c53fq3c5ngatbhhj66";

const enviarAlWebhook = async (datosCompra) => {
  const payload = {
    tipo: "playera",
    nombre: datosCompra.nombre,
    email: datosCompra.email,
    telefono: datosCompra.telefono,
    color: datosCompra.color.nombre,
    talla: datosCompra.talla,
    direccion: datosCompra.calle + (datosCompra.colonia ? ", " + datosCompra.colonia : ""),
    ciudad: datosCompra.ciudad,
    estado: datosCompra.estado,
    cp: datosCompra.cp,
    pedido_id: `HH-${Date.now()}`,
    fecha: new Date().toLocaleDateString("es-MX"),
    monto: "$500 MXN"
  };
  try {
    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    console.log("✅ Webhook enviado:", payload.pedido_id);
  } catch (err) {
    console.error("❌ Error webhook:", err);
  }
};

// Imágenes de playeras (usamos las subidas como URLs base64 via referencia visual)
// Como son archivos locales del usuario, usamos representaciones de color
const IMAGEN_PLAYERA = {
  verde: "https://i.imgur.com/placeholder.png",
  blanco: "https://i.imgur.com/placeholder.png",
  rojo: "https://i.imgur.com/placeholder.png",
  negro: "https://i.imgur.com/placeholder.png",
};

// ─── COMPONENTES UTILITARIOS ──────────────────────────────────────────────────
const Logo = ({ size = 40 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: "linear-gradient(135deg, #0d1b2a, #1a2d42)",
      border: "2px solid #C9A84C",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.35, fontFamily: "'Playfair Display', serif",
      color: "#C9A84C", fontWeight: 700, letterSpacing: 1,
      boxShadow: "0 0 12px rgba(201,168,76,0.3)"
    }}>HH</div>
    <div>
      <div style={{ fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontSize: size * 0.45, fontWeight: 700, lineHeight: 1 }}>HUHU</div>
      <div style={{ fontFamily: "'Montserrat', sans-serif", color: "#8899aa", fontSize: size * 0.25, letterSpacing: 3, textTransform: "uppercase" }}>TEAM</div>
    </div>
  </div>
);

const Btn = ({ children, onClick, variant = "gold", disabled, style = {} }) => {
  const base = {
    padding: "12px 28px", borderRadius: 6, border: "none",
    fontFamily: "'Montserrat', sans-serif", fontWeight: 700,
    fontSize: 14, letterSpacing: 2, textTransform: "uppercase",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.2s", opacity: disabled ? 0.5 : 1,
    ...style
  };
  const variants = {
    gold: { background: "linear-gradient(135deg, #C9A84C, #e8c96d)", color: "#0d1b2a" },
    outline: { background: "transparent", color: "#C9A84C", border: "1.5px solid #C9A84C" },
    dark: { background: "#0d1b2a", color: "#C9A84C", border: "1.5px solid #1e3a5f" },
    danger: { background: "linear-gradient(135deg, #c0392b, #e74c3c)", color: "#fff" },
  };
  return <button style={{ ...base, ...variants[variant] }} onClick={onClick} disabled={disabled}>{children}</button>;
};

const Input = ({ label, value, onChange, type = "text", placeholder, required }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: "block", fontFamily: "'Montserrat', sans-serif", fontSize: 11, letterSpacing: 2, color: "#8899aa", textTransform: "uppercase", marginBottom: 6 }}>
      {label}{required && <span style={{ color: "#C9A84C" }}> *</span>}
    </label>
    <input
      type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{
        width: "100%", padding: "11px 14px", background: "#0d1b2a",
        border: "1.5px solid #1e3a5f", borderRadius: 6, color: "#e8ecf0",
        fontFamily: "'Montserrat', sans-serif", fontSize: 14, outline: "none",
        boxSizing: "border-box", transition: "border-color 0.2s"
      }}
    />
  </div>
);

// ─── PANTALLA: LOGIN ──────────────────────────────────────────────────────────
const PantallaLogin = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [nombre, setNombre] = useState("");
  const [modo, setModo] = useState("login");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!email || !pass) { setError("Por favor completa todos los campos."); return; }
    if (modo === "registro" && !nombre) { setError("Ingresa tu nombre."); return; }
    if (!email.includes("@")) { setError("Correo inválido."); return; }
    if (pass.length < 6) { setError("La contraseña debe tener al menos 6 caracteres."); return; }
    setError("");
    onLogin({ email, nombre: nombre || email.split("@")[0] });
  };

  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(160deg, #060e18 0%, #0d1b2a 50%, #091520 100%)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
      fontFamily: "'Montserrat', sans-serif"
    }}>
      {/* Fondo decorativo */}
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: "absolute", borderRadius: "50%",
            width: 300 + i * 80, height: 300 + i * 80,
            border: "1px solid rgba(201,168,76,0.05)",
            top: "50%", left: "50%",
            transform: `translate(-50%, -50%)`,
            animation: `pulse ${4 + i}s ease-in-out infinite alternate`
          }} />
        ))}
      </div>

      <div style={{
        background: "rgba(13,27,42,0.95)", backdropFilter: "blur(20px)",
        border: "1px solid rgba(201,168,76,0.2)", borderRadius: 16,
        padding: "48px 40px", width: "100%", maxWidth: 420,
        boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 40px rgba(201,168,76,0.05)",
        position: "relative", zIndex: 1
      }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <Logo size={48} />
          <div style={{ marginTop: 20, height: 1, background: "linear-gradient(to right, transparent, #C9A84C, transparent)" }} />
          <p style={{ color: "#8899aa", fontSize: 13, marginTop: 16 }}>
            {modo === "login" ? "Bienvenido de vuelta" : "Únete al equipo"}
          </p>
        </div>

        {modo === "registro" && <Input label="Tu nombre" value={nombre} onChange={setNombre} placeholder="Hugo" required />}
        <Input label="Correo electrónico" value={email} onChange={setEmail} type="email" placeholder="tu@correo.com" required />
        <Input label="Contraseña" value={pass} onChange={setPass} type="password" placeholder="••••••••" required />

        {error && <p style={{ color: "#e74c3c", fontSize: 13, marginBottom: 16, textAlign: "center" }}>{error}</p>}

        <Btn onClick={handleSubmit} style={{ width: "100%", marginBottom: 16 }}>
          {modo === "login" ? "Entrar →" : "Registrarme →"}
        </Btn>

        <div style={{ textAlign: "center" }}>
          <button onClick={() => { setModo(modo === "login" ? "registro" : "login"); setError(""); }}
            style={{ background: "none", border: "none", color: "#C9A84C", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>
            {modo === "login" ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
          </button>
        </div>

        <p style={{ textAlign: "center", color: "#4a6080", fontSize: 11, marginTop: 24, letterSpacing: 1 }}>
          SÍGUENOS… O TE PIERDES LO QUE NADIE MÁS TE CUENTA.
        </p>
      </div>
    </div>
  );
};

// ─── PANTALLA: TIENDA ─────────────────────────────────────────────────────────
const TarjetaPlayera = ({ color, onComprar }) => {
  const [selColor, setSelColor] = useState(COLORES_PLAYERA[0]);
  const [selTalla, setSelTalla] = useState("");

  return (
    <div style={{
      background: "linear-gradient(160deg, #0d1b2a, #091520)",
      border: "1px solid rgba(201,168,76,0.25)", borderRadius: 14,
      overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.4)"
    }}>
      {/* Preview visual playera */}
      <div style={{
        height: 220, background: `linear-gradient(135deg, ${selColor.hex}dd, ${selColor.hex}88)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08), transparent 60%)"
        }} />
        {/* Silueta de playera SVG */}
        <svg width="120" height="130" viewBox="0 0 120 130" fill="none" style={{ filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.4))" }}>
          <path d="M20 20 L5 50 L30 55 L30 120 L90 120 L90 55 L115 50 L100 20 L80 30 C80 30 75 38 60 38 C45 38 40 30 40 30 Z"
            fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <text x="60" y="85" textAnchor="middle" fill="rgba(255,255,255,0.9)"
            style={{ fontFamily: "serif", fontSize: 14, fontWeight: "bold" }}>MÉXICO</text>
          <text x="60" y="100" textAnchor="middle" fill="rgba(255,255,255,0.6)"
            style={{ fontFamily: "serif", fontSize: 10 }}>10</text>
        </svg>
        <div style={{
          position: "absolute", top: 12, right: 12,
          background: "rgba(201,168,76,0.9)", color: "#0d1b2a",
          fontFamily: "'Montserrat', sans-serif", fontWeight: 800,
          fontSize: 16, padding: "4px 12px", borderRadius: 20
        }}>$500 MXN</div>
      </div>

      <div style={{ padding: "24px 24px 28px" }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontSize: 22, margin: "0 0 4px" }}>
          Jersey México Baseball
        </h3>
        <p style={{ color: "#8899aa", fontSize: 13, margin: "0 0 20px", lineHeight: 1.5 }}>
          Edición especial HUHU × Selección Mexicana. Tela premium, diseño oficial.
        </p>

        {/* Selector de color */}
        <div style={{ marginBottom: 16 }}>
          <p style={{ color: "#8899aa", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>
            Color: <span style={{ color: "#e8ecf0" }}>{selColor.nombre}</span>
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            {COLORES_PLAYERA.map(c => (
              <button key={c.nombre} onClick={() => setSelColor(c)}
                style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: c.hex, border: selColor.nombre === c.nombre ? "3px solid #C9A84C" : "2px solid rgba(255,255,255,0.1)",
                  cursor: "pointer", transition: "all 0.2s",
                  boxShadow: selColor.nombre === c.nombre ? `0 0 12px ${c.hex}` : "none"
                }} />
            ))}
          </div>
        </div>

        {/* Selector de talla */}
        <div style={{ marginBottom: 24 }}>
          <p style={{ color: "#8899aa", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Talla</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {TALLAS.map(t => (
              <button key={t} onClick={() => setSelTalla(t)}
                style={{
                  padding: "6px 14px", borderRadius: 6,
                  border: selTalla === t ? "2px solid #C9A84C" : "1.5px solid #1e3a5f",
                  background: selTalla === t ? "rgba(201,168,76,0.15)" : "transparent",
                  color: selTalla === t ? "#C9A84C" : "#8899aa",
                  fontFamily: "'Montserrat', sans-serif", fontSize: 12, fontWeight: 700,
                  cursor: "pointer", transition: "all 0.2s"
                }}>{t}</button>
            ))}
          </div>
        </div>

        <Btn onClick={() => onComprar({ color: selColor, talla: selTalla })} disabled={!selTalla} style={{ width: "100%" }}>
          {selTalla ? `Comprar talla ${selTalla}` : "Selecciona tu talla"}
        </Btn>
      </div>
    </div>
  );
};

const TarjetaPlan = ({ plan, onComprar }) => (
  <div style={{
    background: plan.destacado ? "linear-gradient(160deg, #122338, #0d1b2a)" : "linear-gradient(160deg, #0d1b2a, #091520)",
    border: plan.destacado ? "1.5px solid rgba(201,168,76,0.5)" : "1px solid rgba(201,168,76,0.15)",
    borderRadius: 14, padding: "28px 24px",
    boxShadow: plan.destacado ? "0 20px 60px rgba(201,168,76,0.1), 0 0 0 1px rgba(201,168,76,0.1)" : "0 10px 40px rgba(0,0,0,0.3)",
    position: "relative", overflow: "hidden"
  }}>
    {plan.destacado && (
      <div style={{
        position: "absolute", top: 16, right: -28, background: "linear-gradient(135deg, #C9A84C, #e8c96d)",
        color: "#0d1b2a", fontSize: 10, fontWeight: 800, letterSpacing: 2,
        padding: "4px 40px", transform: "rotate(45deg)", fontFamily: "'Montserrat', sans-serif"
      }}>MÁS POPULAR</div>
    )}
    <p style={{ color: "#8899aa", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 8px" }}>Curso IA Negocios</p>
    <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#e8ecf0", fontSize: 20, margin: "0 0 4px" }}>{plan.nombre}</h3>
    <div style={{ fontSize: 32, fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontWeight: 700, margin: "12px 0" }}>
      {plan.precio} <span style={{ fontSize: 14, color: "#8899aa", fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}>MXN</span>
    </div>
    <p style={{ color: "#8899aa", fontSize: 13, lineHeight: 1.6, margin: "0 0 20px" }}>{plan.descripcion}</p>
    <div style={{ marginBottom: 24 }}>
      {plan.beneficios.map(b => (
        <div key={b} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <span style={{ color: "#C9A84C", fontSize: 16 }}>✦</span>
          <span style={{ color: "#c8d4e0", fontSize: 13, fontFamily: "'Montserrat', sans-serif" }}>{b}</span>
        </div>
      ))}
    </div>
    <Btn onClick={() => onComprar(plan)} variant={plan.destacado ? "gold" : "outline"} style={{ width: "100%" }}>
      Obtener acceso →
    </Btn>
  </div>
);

// ─── PANTALLA: FORMULARIO ENVÍO PLAYERA ──────────────────────────────────────
const FormularioEnvio = ({ seleccion, onConfirmar, onVolver }) => {
  const [form, setForm] = useState({ nombre: "", telefono: "", calle: "", colonia: "", ciudad: "", estado: "", cp: "", referencias: "" });
  const [paso, setPaso] = useState(1); // 1: datos, 2: pago, 3: confirmado

  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));
  const completo = form.nombre && form.telefono && form.calle && form.ciudad && form.estado && form.cp;

  if (paso === 3) {
    return (
      <div style={{ textAlign: "center", padding: "40px 20px" }}>
        <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontSize: 28, margin: "0 0 12px" }}>¡Pedido Recibido!</h2>
        <p style={{ color: "#8899aa", fontSize: 14, lineHeight: 1.7, maxWidth: 400, margin: "0 auto 16px" }}>
          Tu jersey <strong style={{ color: "#e8ecf0" }}>{seleccion.color.nombre}</strong> talla <strong style={{ color: "#e8ecf0" }}>{seleccion.talla}</strong> está en proceso.
        </p>
        <div style={{
          background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)",
          borderRadius: 10, padding: 20, maxWidth: 360, margin: "0 auto 28px"
        }}>
          <p style={{ color: "#C9A84C", fontSize: 13, fontWeight: 700, margin: "0 0 8px" }}>📦 Fecha de entrega estimada</p>
          <p style={{ color: "#e8ecf0", fontSize: 14, margin: 0 }}>3 a 10 días hábiles conforme a disponibilidad</p>
        </div>
        <p style={{ color: "#8899aa", fontSize: 12, marginBottom: 28 }}>
          Recibirás confirmación en tu correo y WhatsApp con los detalles de tu pedido.
        </p>
        <Btn onClick={onVolver}>Volver a la tienda</Btn>
      </div>
    );
  }

  if (paso === 2) {
    return (
      <div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontSize: 22, margin: "0 0 6px" }}>Confirmar y Pagar</h3>
        <p style={{ color: "#8899aa", fontSize: 13, margin: "0 0 28px" }}>Revisa tu pedido antes de proceder al pago</p>

        <div style={{
          background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)",
          borderRadius: 10, padding: 20, marginBottom: 24
        }}>
          <p style={{ color: "#8899aa", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", margin: "0 0 12px" }}>Resumen del pedido</p>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ color: "#c8d4e0", fontSize: 14 }}>Jersey México Baseball</span>
            <span style={{ color: "#C9A84C", fontWeight: 700 }}>$500 MXN</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ color: "#8899aa", fontSize: 13 }}>Color: {seleccion.color.nombre}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <span style={{ color: "#8899aa", fontSize: 13 }}>Talla: {seleccion.talla}</span>
          </div>
          <div style={{ height: 1, background: "rgba(201,168,76,0.2)", marginBottom: 12 }} />
          <p style={{ color: "#8899aa", fontSize: 12, margin: "0 0 4px" }}>Envío a: {form.nombre}</p>
          <p style={{ color: "#8899aa", fontSize: 12, margin: 0 }}>{form.calle}, {form.colonia}, {form.ciudad}, {form.estado} CP {form.cp}</p>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <Btn variant="outline" onClick={() => setPaso(1)} style={{ flex: 1 }}>← Editar datos</Btn>
          <Btn onClick={async () => { await enviarAlWebhook({ ...form, color: seleccion.color, talla: seleccion.talla }); setPaso(3); }} style={{ flex: 2 }}>Confirmar pedido ✓</Btn>
        </div>
        <p style={{ color: "#4a6080", fontSize: 11, textAlign: "center", marginTop: 16 }}>
          El cobro se realizará por transferencia o efectivo. Te contactaremos por WhatsApp para coordinar el pago.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div style={{
          width: 40, height: 40, borderRadius: "50%",
          background: `${seleccion.color.hex}`, border: "2px solid #C9A84C",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{seleccion.talla}</span>
        </div>
        <div>
          <p style={{ margin: 0, color: "#e8ecf0", fontSize: 14, fontWeight: 600 }}>Jersey {seleccion.color.nombre} — Talla {seleccion.talla}</p>
          <p style={{ margin: 0, color: "#C9A84C", fontSize: 13 }}>$500 MXN</p>
        </div>
      </div>

      <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontSize: 20, margin: "0 0 20px" }}>Datos de envío</h3>

      <Input label="Nombre completo" value={form.nombre} onChange={set("nombre")} placeholder="Tu nombre completo" required />
      <Input label="Teléfono / WhatsApp" value={form.telefono} onChange={set("telefono")} placeholder="55 1234 5678" required />
      <Input label="Calle y número" value={form.calle} onChange={set("calle")} placeholder="Av. Insurgentes 123" required />
      <Input label="Colonia" value={form.colonia} onChange={set("colonia")} placeholder="Col. Centro" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Input label="Ciudad" value={form.ciudad} onChange={set("ciudad")} placeholder="CDMX" required />
        <Input label="Código Postal" value={form.cp} onChange={set("cp")} placeholder="06600" required />
      </div>
      <Input label="Estado" value={form.estado} onChange={set("estado")} placeholder="Ciudad de México" required />
      <Input label="Referencias" value={form.referencias} onChange={set("referencias")} placeholder="Entre calles, color de casa…" />

      <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
        <Btn variant="outline" onClick={onVolver} style={{ flex: 1 }}>← Volver</Btn>
        <Btn onClick={() => setPaso(2)} disabled={!completo} style={{ flex: 2 }}>Continuar →</Btn>
      </div>
    </div>
  );
};

// ─── NAV ──────────────────────────────────────────────────────────────────────
const Nav = ({ usuario, seccionActiva, setSeccion, onLogout }) => {
  const tabs = [
    { id: "tienda", label: "Tienda", icon: "🛒" },
    { id: "cursos", label: "Cursos IA", icon: "🤖" },
    { id: "pedidos", label: "Mis Pedidos", icon: "📦" },
  ];
  return (
    <nav style={{
      background: "rgba(9,21,32,0.98)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(201,168,76,0.15)", padding: "0 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: 64, position: "sticky", top: 0, zIndex: 100
    }}>
      <Logo size={32} />
      <div style={{ display: "flex", gap: 4 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setSeccion(t.id)}
            style={{
              padding: "6px 16px", borderRadius: 6, border: "none",
              background: seccionActiva === t.id ? "rgba(201,168,76,0.15)" : "transparent",
              color: seccionActiva === t.id ? "#C9A84C" : "#8899aa",
              fontFamily: "'Montserrat', sans-serif", fontSize: 12, fontWeight: 600,
              cursor: "pointer", transition: "all 0.2s", letterSpacing: 1
            }}>
            <span style={{ marginRight: 4 }}>{t.icon}</span>{t.label}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ color: "#8899aa", fontSize: 12, fontFamily: "'Montserrat', sans-serif" }}>
          Hola, <span style={{ color: "#C9A84C" }}>{usuario.nombre}</span>
        </span>
        <button onClick={onLogout}
          style={{ background: "none", border: "1px solid #1e3a5f", borderRadius: 6, color: "#8899aa", fontSize: 11, padding: "5px 12px", cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}>
          Salir
        </button>
      </div>
    </nav>
  );
};

// ─── APP PRINCIPAL ────────────────────────────────────────────────────────────
export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [seccion, setSeccion] = useState("tienda");
  const [comprandoPlayera, setComprandoPlayera] = useState(null);
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    // Cargar Google Fonts
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Montserrat:wght@400;600;700;800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  if (!usuario) return <PantallaLogin onLogin={setUsuario} />;

  const handleComprarPlan = (plan) => {
    window.open(plan.link, "_blank");
  };

  const handleConfirmarPlayera = (datosEnvio) => {
    const nuevoPedido = {
      id: `HH-${Date.now()}`,
      tipo: "playera",
      ...datosEnvio,
      fecha: new Date().toLocaleDateString("es-MX"),
      estado: "Recibido"
    };
    setPedidos(p => [nuevoPedido, ...p]);
    setComprandoPlayera(null);
    setSeccion("pedidos");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #060e18 0%, #0a1520 100%)",
      color: "#e8ecf0"
    }}>
      <Nav usuario={usuario} seccionActiva={seccion} setSeccion={(s) => { setSeccion(s); setComprandoPlayera(null); }} onLogout={() => setUsuario(null)} />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>

        {/* ── TIENDA ── */}
        {seccion === "tienda" && !comprandoPlayera && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <p style={{ color: "#8899aa", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 8 }}>Tienda oficial</p>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: "#e8ecf0", margin: 0 }}>
                Colección HUHU <span style={{ color: "#C9A84C" }}>×</span> México
              </h1>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 28 }}>
              <TarjetaPlayera onComprar={(sel) => setComprandoPlayera(sel)} />
            </div>
          </div>
        )}

        {/* ── FORMULARIO PLAYERA ── */}
        {seccion === "tienda" && comprandoPlayera && (
          <div style={{ maxWidth: 560, margin: "0 auto" }}>
            <div style={{
              background: "linear-gradient(160deg, #0d1b2a, #091520)",
              border: "1px solid rgba(201,168,76,0.2)", borderRadius: 14, padding: "36px 32px"
            }}>
              <FormularioEnvio
                seleccion={comprandoPlayera}
                onConfirmar={handleConfirmarPlayera}
                onVolver={() => setComprandoPlayera(null)}
              />
            </div>
          </div>
        )}

        {/* ── CURSOS ── */}
        {seccion === "cursos" && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <p style={{ color: "#8899aa", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 8 }}>Formación digital</p>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: "#e8ecf0", margin: 0 }}>
                IA Aplicada <span style={{ color: "#C9A84C" }}>para Negocios</span>
              </h1>
              <p style={{ color: "#8899aa", fontSize: 15, marginTop: 12, maxWidth: 600, lineHeight: 1.7 }}>
                Aprende a usar Inteligencia Artificial para hacer crecer tu negocio. Elige el plan que va con tus metas.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
              {PLANES.map(plan => <TarjetaPlan key={plan.id} plan={plan} onComprar={handleComprarPlan} />)}
            </div>
          </div>
        )}

        {/* ── PEDIDOS ── */}
        {seccion === "pedidos" && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <p style={{ color: "#8899aa", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 8 }}>Tu historial</p>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: "#e8ecf0", margin: 0 }}>Mis Pedidos</h1>
            </div>
            {pedidos.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 20px" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📦</div>
                <p style={{ color: "#8899aa", fontSize: 15 }}>Aún no tienes pedidos.</p>
                <Btn onClick={() => setSeccion("tienda")} variant="outline" style={{ marginTop: 16 }}>Ir a la tienda</Btn>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {pedidos.map(p => (
                  <div key={p.id} style={{
                    background: "linear-gradient(160deg, #0d1b2a, #091520)",
                    border: "1px solid rgba(201,168,76,0.2)", borderRadius: 12, padding: 24,
                    display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16
                  }}>
                    <div>
                      <p style={{ margin: "0 0 4px", color: "#C9A84C", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Pedido {p.id}</p>
                      <p style={{ margin: "0 0 4px", color: "#e8ecf0", fontSize: 16, fontWeight: 600 }}>
                        Jersey México — {p.color?.nombre} / Talla {p.talla}
                      </p>
                      <p style={{ margin: 0, color: "#8899aa", fontSize: 13 }}>Fecha: {p.fecha} · Envío a: {p.nombre}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{
                        background: "rgba(201,168,76,0.15)", color: "#C9A84C",
                        padding: "6px 16px", borderRadius: 20, fontSize: 12,
                        fontFamily: "'Montserrat', sans-serif", fontWeight: 700
                      }}>● {p.estado}</span>
                      <p style={{ color: "#8899aa", fontSize: 12, margin: "8px 0 0" }}>Entrega: 3-10 días hábiles</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid rgba(201,168,76,0.1)", padding: "24px",
        textAlign: "center", marginTop: 80
      }}>
        <p style={{ color: "#4a6080", fontSize: 12, fontFamily: "'Montserrat', sans-serif", letterSpacing: 2 }}>
          SÍGUENOS… O TE PIERDES LO QUE NADIE MÁS TE CUENTA. · HUHU TEAM © 2025
        </p>
      </footer>
    </div>
  );
}
