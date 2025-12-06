import { useEffect, useState } from "react";
import UserController from "../../user/user.controller.js";

export default function UsersPage() {
  const empty = { id: null, fullName: "", email: "", phone: "" };

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(empty);
  const [modal, setModal] = useState(false);
  const [search, setSearch] = useState("");

  const load = async () => {
    const res = await UserController.getAll();
    if (res?.success) setUsers(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setForm(empty);
    setModal(true);
  };

  const openEdit = (u) => {
    setForm(u);
    setModal(true);
  };

  const save = async () => {
    const res = form.id
      ? await UserController.update(form)
      : await UserController.create(form);

    if (res?.success) {
      setModal(false);
      load();
    }
  };

  const remove = async (id) => {
    if (!confirm("Eliminar usuario?")) return;
    await UserController.remove(id);
    load();
  };

  const filtered = users.filter((u) =>
    u.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page" style={{ padding: 0 }}>
      <header className="header">
        <h1 className="title">Usuarios</h1>
        <button className="btn-primary" onClick={openCreate}>
          + Nuevo Usuario
        </button>
      </header>

      {/* Buscador */}
      <div className="search-box">
        <input
          className="search-input"
          placeholder="Buscar por nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Tabla */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty">No hay usuarios</td>
              </tr>
            ) : (
              filtered.map((u) => (
                <tr key={u.id}>
                  <td>#{u.id}</td>
                  <td>{u.fullName}</td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  <td className="actions">
                    <button className="btn-edit" onClick={() => openEdit(u)}>
                      Editar
                    </button>
                    <button className="btn-delete" onClick={() => remove(u.id)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {modal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title">
              {form.id ? "Editar Usuario" : "Nuevo Usuario"}
            </h2>

            <input
              className="input"
              placeholder="Nombre completo"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />

            <input
              className="input"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              className="input"
              placeholder="Teléfono"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setModal(false)}>
                Cancelar
              </button>
              <button className="btn-primary" onClick={save}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
