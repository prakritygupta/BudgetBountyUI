/* ------------------------------------------------------------------
   CrudPage.jsx  –  shared CRUD component with inline styles
-------------------------------------------------------------------*/
import { useEffect, useMemo, useState } from "react";
import api                 from "../../api/client";
import { normalize, toBool } from "../../utils/data";
import bus                 from "../../eventBus";

/* ---------- embed styles once ---------- */
const CrudPageStyles = () => (
  <style>{`
    /* ===== Filter bar ===== */
    .filter-bar{
      display:flex;flex-wrap:wrap;align-items:flex-end;gap:1.5rem;
      padding:1.5rem;background:#f9fafb;border:1px solid #e5e7eb;
      border-radius:8px;margin-bottom:2rem;
    }
    .filter-field{display:flex;flex-direction:column;gap:.5rem;flex:1 1 200px;}
    .filter-field label{font-size:.875rem;font-weight:500;color:#374151;}
    .filter-bar input,.filter-bar select{
      width:100%;padding:.625rem .75rem;border:1px solid #d1d5db;border-radius:6px;
      background:#fff;transition:border-color .2s,box-shadow .2s;
    }
    .filter-bar input:focus,.filter-bar select:focus{
      outline:none;border-color:#6d28d9;box-shadow:0 0 0 3px rgba(109,40,217,.1);
    }
    .filter-bar .btn-secondary{margin-bottom:0;}

    /* ===== Table ===== */
    table{width:100%;border-collapse:collapse;font-size:.875rem;border-radius:.5rem;overflow:hidden;}
    thead{background:linear-gradient(90deg,#7c3aed,#4c1d95);color:#fff;}
    thead th{padding:.75rem 1rem;text-align:left;cursor:pointer;user-select:none;}
    tbody tr:hover{background:#f3e8ff;}
    tbody td{padding:.75rem 1rem;border-bottom:1px solid #e5e7eb;color:#374151;}

    /* status pills */
    .status-badge{padding:.15rem .55rem;border-radius:.35rem;font-size:.75rem;font-weight:600;}
    .status-success{background:#d1fae5;color:#047857;}
    .status-error  {background:#fee2e2;color:#b91c1c;}

    /* action buttons */
    .actions button{margin-right:.4rem;padding:.35rem .7rem;border-radius:.375rem;font-size:.75rem;font-weight:600;border:none;cursor:pointer;transition:background .18s;}
    .actions .btn-secondary{background:#c7d2fe;color:#4c1d95;}
    .actions .btn-secondary:hover{background:#a78bfa;color:#fff;}
    .actions .btn-danger{background:#f87171;color:#fff;}
    .actions .btn-danger:hover{background:#ef4444;}
  `}</style>
);

/* ------------------------------------------------------------------
   Component
-------------------------------------------------------------------*/
export default function CrudPage({
  title,
  path,
  idKey = "id",
  fieldDefs = [],
  listFields = null,          // optional subset of columns to show
}) {
  const empty = useMemo(() => {
    const e = {};
    fieldDefs.forEach((f) => (e[f.name] = ""));
    return e;
  }, [fieldDefs]);

  const [rows, setRows]       = useState([]);
  const [form, setForm]       = useState(empty);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg]         = useState("");

  const [filters, setFilters] = useState({});
  const [sortKey, setSortKey] = useState(idKey);
  const [sortDir, setSortDir] = useState("desc");

  const load = async () => {
    setLoading(true);
    setMsg("");
    try {
      const res = await api.get(path);
      setRows(normalize(res.data));
    } catch (e) {
      setRows([]);
      setMsg(e?.response?.data?.message || e.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setForm(empty);
    setEditing(null);
    load();
  }, [path, empty]);

  const onChange       = (k, v) => setForm((s) => ({ ...s, [k]: v }));
  const toNumberOrNull = (v) => (v === "" ? null : Number(v));

  const coerceTypes = (body) => {
    const out = {};
    for (const f of fieldDefs) {
      const v = body[f.name];
      if (f.type === "number")       out[f.name] = toNumberOrNull(v);
      else if (f.type === "boolean") out[f.name] = toBool(v);
      else if (f.type === "date" && v) out[f.name] = v + "T00:00:00";
      else out[f.name] = typeof v === "string" ? v.trim() : v;
    }
    return out;
  };

  // Ensure we have a valid activityId: reuse latest for user or create one with a valid enum value
  const ensureActivityId = async (userId) => {
    try {
      const listRes = await api.get(`/activities`); // base URL already includes /api
      const all = Array.isArray(listRes.data) ? listRes.data : (listRes.data?.content || []);
      const mine = all.filter(a => Number(a.userId) === Number(userId));
      if (mine.length) {
        const latest = mine.sort((a,b) => new Date(b.activityDate) - new Date(a.activityDate));
        const id = latest?.activityId ?? latest?.id ?? null;
        if (id != null) return id;
      }
    } catch { /* ignore and create */ }

    const created = await api.post(`/activities`, {
      userId,
      activityType: 'PROMOTIONAL_EVENT',                  // use an enum your backend accepts
      activityDate: new Date().toISOString().slice(0,19), // "yyyy-MM-dd'T'HH:mm:ss"
    });
    const id = created?.data?.activityId ?? created?.data?.id ?? null;
    if (id == null) throw new Error('Activity creation did not return an id');
    return id;
  };

  const submit = async (e) => {
    e.preventDefault();
// ---------- basic required-field validation (REPLACE this whole block) ----------
  const errors = [];
  fieldDefs.forEach((f) => {
  // Consider a field "missing" only if it is empty string or null/undefined
  const isMissing =
    form[f.name] === "" || form[f.name] == null; // accepts false and 0 as present

  if (f.required && isMissing) {
    errors.push(`${f.label} is required`);
  }
  });
  if (errors.length) {
  setMsg(errors.join(", "));
  return;
  }

   const isUsers = path === "/users";
    let delta = 0;
    let targetUserId = null;

    if (isUsers) {
      if (editing != null) {
        const prev = rows.find(r => String(r[idKey]) === String(editing));
        const prevPts = Number(prev?.points ?? 0);
        const nextPts = Number(form.points ?? 0);
        delta = (isNaN(nextPts) ? 0 : nextPts) - (isNaN(prevPts) ? 0 : prevPts);
        targetUserId = editing;
      } else {
        const initial = Number(form.points ?? 0);
        delta = isNaN(initial) ? 0 : initial;
      }
    }

    try {
      const body = coerceTypes(form);

      if (editing != null) {
        // Update main record
        await api.put(`${path}/${editing}`, body);
        setMsg("Record updated successfully");

        // Non-blocking synthetic adjustment
        if (isUsers && delta !== 0 && targetUserId != null) {
          try {
            if (delta > 0) {
              const activityId = await ensureActivityId(targetUserId);
              const payload = {
                userId: targetUserId,
                points: delta,
                earnedAt: new Date().toISOString().slice(0,19), // LocalDateTime-safe
                source: "ADMIN_ADJUST"
              };
              payload.activityId = activityId; // include exactly one non-null key
              await api.post(`/rewards`, payload);
            } else {
              await api.post(`/redemptions`, {
                userId: targetUserId,
                pointsSpent: -delta,
                status: "SUCCESS",
                redeemedAt: new Date().toISOString().slice(0,19),
                source: "ADMIN_ADJUST"
              });
            }
          } catch (adjErr) {
            // Log only; do not block user UI with catalog/enum/one-of failures
            console.warn("Adjustment failed (non-blocking):", adjErr);
          }
        }

        // Always refresh list and notify
        setForm(empty);
        setEditing(null);
        await load();
        bus.emit("userPointsUpdated", { userId: editing, at: Date.now() });

      } else {
        // Create main record
        const res = await api.post(path, body);
        setMsg("Record created successfully");

        // New id resolution
        const newId = res?.data?.[idKey] ?? res?.data?.userId ?? res?.data?.id ?? null;

        // Non-blocking synthetic adjustment
        if (isUsers && newId != null && delta !== 0) {
          try {
            if (delta > 0) {
              const activityId = await ensureActivityId(newId);
              const payload = {
                userId: newId,
                points: delta,
                earnedAt: new Date().toISOString().slice(0,19),
                source: "ADMIN_ADJUST"
              };
              payload.activityId = activityId; // include exactly one non-null key
              await api.post(`/rewards`, payload);
            } else {
              await api.post(`/redemptions`, {
                userId: newId,
                pointsSpent: -delta,
                status: "SUCCESS",
                redeemedAt: new Date().toISOString().slice(0,19),
                source: "ADMIN_ADJUST"
              });
            }
          } catch (adjErr) {
            console.warn("Adjustment failed (non-blocking):", adjErr);
          }
          bus.emit("userPointsUpdated", { userId: newId, at: Date.now() });
        }

        // Always refresh list and clear form
        setForm(empty);
        setEditing(null);
        await load();
      }
    } catch (err) {
      setMsg(err?.response?.data?.message || err.message || "Operation failed");
    }
  };

  const edit = (r) => {
    setEditing(r[idKey]);
    const f = {};
    fieldDefs.forEach((d) => (f[d.name] = r[d.name] ?? ""));
    setForm(f);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const del = async (id) => {
    if (!confirm(`Are you sure you want to delete this ${title.toLowerCase()}?`)) return;
    try {
      await api.delete(`${path}/${id}`);
      setMsg("Record deleted successfully");
      load();
    } catch {
      setMsg("Delete failed");
    }
  };

  const allKeys = useMemo(() => {
    const base = new Set(fieldDefs.map((f) => f.name));
    rows.forEach((r) => Object.keys(r ?? {}).forEach((k) => base.add(k)));
    let arr = Array.from(base);
    if (listFields?.length) arr = arr.filter((k) => listFields.includes(k));
    arr.sort((a, b) => (a === idKey ? -1 : b === idKey ? 1 : a.localeCompare(b)));
    return arr;
  }, [rows, fieldDefs, idKey, listFields]);

  const filteredRows = useMemo(() => {
    let out = [...rows];
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== "") out = out.filter((r) => String(r[k] ?? "").toLowerCase().includes(String(v).toLowerCase()));
    });
    out.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      if (av == null) return 1;
      if (bv == null) return -1;
      if (av < bv)  return sortDir === "asc" ? -1 : 1;
      if (av > bv)  return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return out;
  }, [rows, filters, sortKey, sortDir]);

  const renderFieldInput = (field, value, onChangeFn, isFilter = false) => {
    switch (field.type) {
      case "boolean":
        return (
          <select value={value} onChange={(e) => onChangeFn(e.target.value)}>
            <option value="">{isFilter ? "All" : "Select..."}</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        );
      case "select":
        return (
          <select value={value} onChange={(e) => onChangeFn(e.target.value)}>
            <option value="">{isFilter ? "All" : "Select..."}</option>
            {field.options?.map((o) => (
              <option key={o.value} value={o.value}>{o.label || o.value}</option>
            ))}
          </select>
        );
      case "number":
        return (
          <input
            type="number"
            value={value}
            placeholder={isFilter ? `Filter by ${field.label}` : ""}
            onChange={(e) => onChangeFn(e.target.value)}
          />
        );
      default:
        return (
          <input
            type="text"
            value={value}
            placeholder={isFilter ? `Filter by ${field.label}` : ""}
            onChange={(e) => onChangeFn(e.target.value)}
          />
        );
    }
  };

  return (
    <div className="main-body">
      <CrudPageStyles />

      <div className="page-header">
        <h1 className="page-title">{title} Management</h1>
        <p className="page-subtitle">Create, edit, and manage {title.toLowerCase()} records</p>
      </div>

      {/* form */}
      <div className="card">
        <div className="card-header"><h2>{editing ? `Edit ${title}` : `Add New ${title}`}</h2></div>
        <div className="card-body">
          {msg && (
            <div className={`alert ${msg.includes("successfully") ? "alert-success" : "alert-error"}`}>
              {msg.includes("successfully") ? "✓" : "⚠"} {msg}
            </div>
          )}

          <form onSubmit={submit} className="form-grid">
            {fieldDefs.map((f) => (
              <div key={f.name} className="form-field">
                <label>{f.label}{f.required && <span className="required-indicator">*</span>}</label>
                {renderFieldInput(f, form[f.name], (v) => onChange(f.name, v))}
              </div>
            ))}

            <div className="actions">
              <button type="submit" className="btn btn-primary">{editing ? "Update Record" : "Create Record"}</button>
              {editing && (
                <button type="button" className="btn btn-secondary" onClick={() => { setEditing(null); setForm(empty); setMsg(""); }}>
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* table */}
      <div className="card" style={{ marginTop: "2rem" }}>
        <div className="card-header"><h2>{title} Records ({filteredRows.length})</h2></div>
        <div className="card-body">
          <div className="filter-bar">
            {fieldDefs.map((f) => (
              <div key={f.name} className="filter-field">
                <label>{f.label}</label>
                {renderFieldInput(
                  f,
                  filters[f.name] ?? "",
                  (v) => setFilters((s) => ({ ...s, [f.name]: v })),
                  true
                )}
              </div>
            ))}
            <button className="btn btn-secondary" onClick={() => setFilters({})}>Clear Filters</button>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <div className="loading-spinner" style={{ margin: "0 auto 1rem" }} />
              <p>Loading records...</p>
            </div>
          ) : !filteredRows.length ? (
            <div className="empty-state">
              <div className="empty-state-icon">📝</div>
              <h3>No {title.toLowerCase()} records found</h3>
              <p>Create your first {title.toLowerCase()} record using the form above.</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    {allKeys.map((k) => (
                      <th
                        key={k}
                        onClick={() => {
                          if (sortKey === k) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
                          else { setSortKey(k); setSortDir("asc"); }
                        }}
                      >
                        {k.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}
                        {sortKey === k && (sortDir === "asc" ? " ▲" : " ▼")}
                      </th>
                    ))}
                    <th style={{ width: 150 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((r) => (
                    <tr key={r[idKey]}>
                      {allKeys.map((k) => (
                        <td key={k}>
                          {typeof r[k] === "boolean" ? (
                            <span className={`status-badge ${r[k] ? "status-success" : "status-error"}`}>
                              {r[k] ? "Yes" : "No"}
                            </span>
                          ) : (
                            String(r[k] ?? "")
                          )}
                        </td>
                      ))}
                      <td>
                        <div className="actions">
                          <button onClick={() => edit(r)} className="btn btn-secondary btn-sm">Edit</button>
                          <button onClick={() => del(r[idKey])} className="btn btn-danger btn-sm">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
