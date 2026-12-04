import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = (
  import.meta.env.VITE_SUPABASE_URL ||
  "https://xuxxpyggmoeinhuuipvm.supabase.co"
).trim();

const SUPABASE_ANON_KEY = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "sb_publishable_B0hw491TpvevSFv7PCfaeQ_oKkia0SG"
).trim();

const isSupabaseConfigured =
  SUPABASE_URL.startsWith("https://") && SUPABASE_ANON_KEY.length > 10;

const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const FALLBACK_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="#e2e8f0"/><circle cx="40" cy="30" r="14" fill="#64748b"/><path d="M16 70c2-14 12-22 24-22s22 8 24 22" fill="#64748b"/></svg>`
  );

function renderStars(avg, count) {
  const numeric = Number(avg ?? 5);
  const rounded = Math.max(1, Math.min(5, Math.round(numeric)));
  const stars = "★".repeat(rounded) + "☆".repeat(5 - rounded);
  return `${stars} ${numeric.toFixed(1)} (${count ?? 1})`;
}

export default function ComunidadTeasyClean() {
  const [activeTab, setActiveTab] = useState("provider");
  const [profiles, setProfiles] = useState([]);
  const [onlyVerified, setOnlyVerified] = useState(true);
  const [loadingProfiles, setLoadingProfiles] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [cityArea, setCityArea] = useState("Torino");
  const [bio, setBio] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  async function fetchProfiles() {
    if (!supabase) return;
    setLoadingProfiles(true);
    try {
      let query = supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (onlyVerified) {
        query = query.eq("verified", true);
      }

      const { data, error } = await query;
      if (!error) {
        setProfiles(data || []);
      }
    } finally {
      setLoadingProfiles(false);
    }
  }

  useEffect(() => {
    if (activeTab === "profiles") {
      fetchProfiles();
    }
  }, [activeTab, onlyVerified]);

  async function uploadAvatar(file) {
    if (!file || !file.size || !supabase) return FALLBACK_AVATAR;
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error } = await supabase.storage
      .from("avatars")
      .upload(path, file, { cacheControl: "3600", upsert: false });

    if (error) return FALLBACK_AVATAR;

    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    return data?.publicUrl || FALLBACK_AVATAR;
  }

  async function handleSubmit(e, role) {
    e.preventDefault();
    setStatusMsg("");

    if (!supabase) {
      setStatusMsg(
        "Configura primero VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en Vercel y haz un nuevo despliegue."
      );
      return;
    }

    setSubmitting(true);
    try {
      const avatarUrl = await uploadAvatar(avatarFile);

      const { error } = await supabase.from("profiles").insert([
        {
          role,
          full_name: fullName.trim(),
          phone: phone.trim(),
          city_area: cityArea.trim() || "Torino",
          bio: bio.trim(),
          avatar_url: avatarUrl,
          verified: false,
        },
      ]);

      if (error) {
        setStatusMsg(`No se pudo guardar el registro: ${error.message}`);
        return;
      }

      setFullName("");
      setPhone("");
      setCityArea("Torino");
      setBio("");
      setAvatarFile(null);
      setStatusMsg(
        "Registro enviado. Una vez verificado por TeasyClean aparecerá con su insignia en la comunidad."
      );

      if (activeTab === "profiles") {
        fetchProfiles();
      }
    } finally {
      setSubmitting(false);
    }
  }

  const isFormTab = activeTab === "provider" || activeTab === "employer";

  return (
    <section
      id="comunidad-teasyclean"
      style={{
        maxWidth: "920px",
        margin: "2.5rem auto",
        padding: "1.5rem",
        borderRadius: "14px",
        background: "#ffffff",
        boxShadow: "0 8px 28px rgba(15, 23, 42, 0.08)",
      }}
    >
      <h2 style={{ marginTop: 0 }}>TeasyClean Torino — Servicios, Empleo y Perfiles</h2>
      <p style={{ color: "#475569", marginTop: "0.25rem" }}>
        Inscríbete si ofreces servicios de limpieza o si ofreces trabajo / buscas limpieza en Turín, y consulta los perfiles activos.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", margin: "1.25rem 0" }}>
        <button
          type="button"
          onClick={() => {
            setStatusMsg("");
            setActiveTab("provider");
          }}
          style={{
            padding: "0.65rem 1rem",
            borderRadius: "8px",
            border: "1px solid #0f766e",
            background: activeTab === "provider" ? "#0f766e" : "#f8fafc",
            color: activeTab === "provider" ? "#ffffff" : "#0f172a",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Ofrezco servicios de limpieza
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusMsg("");
            setActiveTab("employer");
          }}
          style={{
            padding: "0.65rem 1rem",
            borderRadius: "8px",
            border: "1px solid #0f766e",
            background: activeTab === "employer" ? "#0f766e" : "#f8fafc",
            color: activeTab === "employer" ? "#ffffff" : "#0f172a",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Ofrezco trabajo / Busco limpieza
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusMsg("");
            setActiveTab("profiles");
          }}
          style={{
            padding: "0.65rem 1rem",
            borderRadius: "8px",
            border: "1px solid #0f766e",
            background: activeTab === "profiles" ? "#0f766e" : "#f8fafc",
            color: activeTab === "profiles" ? "#ffffff" : "#0f172a",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Perfiles (Foto, Estrellas y Verificación)
        </button>
      </div>

      {isFormTab && (
        <form
          onSubmit={(e) => handleSubmit(e, activeTab)}
          style={{ display: "flex", flexDirection: "column", gap: "0.9rem", maxWidth: "620px" }}
        >
          <h3 style={{ margin: 0 }}>
            {activeTab === "provider"
              ? "Registro de prestadores de servicio"
              : "Registro de quienes ofrecen trabajo o solicitan limpieza"}
          </h3>

          <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontWeight: 600 }}>
            {activeTab === "provider" ? "Nombre y apellido *" : "Nombre o empresa *"}
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={activeTab === "provider" ? "Ej. Laura Conti" : "Ej. Studio Torino"}
              style={{ padding: "0.65rem", borderRadius: "8px", border: "1px solid #cbd5e1" }}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontWeight: 600 }}>
            Teléfono / WhatsApp *
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ej. +39 379 363 2752"
              style={{ padding: "0.65rem", borderRadius: "8px", border: "1px solid #cbd5e1" }}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontWeight: 600 }}>
            Zona en Turín y disponibilidad / frecuencia *
            <input
              type="text"
              required
              value={cityArea}
              onChange={(e) => setCityArea(e.target.value)}
              placeholder="Ej. Torino Centro / San Salvario — Mañanas"
              style={{ padding: "0.65rem", borderRadius: "8px", border: "1px solid #cbd5e1" }}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontWeight: 600 }}>
            Foto de perfil
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontWeight: 600 }}>
            {activeTab === "provider"
              ? "Experiencia y servicios *"
              : "Detalles de la oferta de empleo o servicio buscado *"}
            <textarea
              rows={3}
              required
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Describe brevemente la experiencia, horarios o necesidades en Turín..."
              style={{ padding: "0.65rem", borderRadius: "8px", border: "1px solid #cbd5e1" }}
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: "0.75rem 1.2rem",
              borderRadius: "8px",
              border: "none",
              background: "#0f766e",
              color: "#ffffff",
              fontWeight: 600,
              cursor: "pointer",
              alignSelf: "flex-start",
            }}
          >
            {submitting ? "Guardando..." : "Enviar registro"}
          </button>

          {statusMsg && (
            <p style={{ margin: 0, fontWeight: 500, color: "#0f766e" }}>{statusMsg}</p>
          )}
        </form>
      )}

      {activeTab === "profiles" && (
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: "0.45rem", fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={onlyVerified}
                onChange={(e) => setOnlyVerified(e.target.checked)}
              />
              Mostrar solo perfiles verificados
            </label>

            <button
              type="button"
              onClick={fetchProfiles}
              style={{
                padding: "0.55rem 0.9rem",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                background: "#f1f5f9",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Actualizar
            </button>
          </div>

          {!isSupabaseConfigured ? (
            <p style={{ color: "#475569" }}>
              Conecta tu proyecto de Supabase (VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY) para cargar perfiles reales con foto, estrellas y verificación.
            </p>
          ) : loadingProfiles ? (
            <p>Cargando perfiles...</p>
          ) : profiles.length === 0 ? (
            <p style={{ color: "#475569" }}>No hay perfiles para mostrar con el filtro actual.</p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                gap: "1rem",
              }}
            >
              {profiles.map((p) => (
                <article
                  key={p.id}
                  style={{
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    padding: "1rem",
                    background: "#f8fafc",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <img
                      src={p.avatar_url || FALLBACK_AVATAR}
                      alt={p.full_name}
                      style={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        background: "#cbd5e1",
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 700 }}>{p.full_name}</div>
                      <div style={{ fontSize: "0.82rem", color: "#475569" }}>
                        {p.role === "provider" ? "Presta servicios" : "Ofrece trabajo / Busca servicio"} ·{" "}
                        {p.city_area}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      display: "inline-block",
                      width: "fit-content",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      padding: "0.15rem 0.55rem",
                      borderRadius: "999px",
                      background: p.verified ? "#dcfce7" : "#f1f5f9",
                      color: p.verified ? "#166534" : "#475569",
                    }}
                  >
                    {p.verified ? "✓ Verificado" : "Pendiente de verificación"}
                  </span>

                  <div style={{ color: "#d97706", fontWeight: 700, fontSize: "0.9rem" }}>
                    {renderStars(p.rating_avg, p.rating_count)}
                  </div>

                  <p style={{ margin: 0, fontSize: "0.88rem", color: "#334155" }}>{p.bio}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}