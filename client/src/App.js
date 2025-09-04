import { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const API = "http://localhost:4000";

function App() {
  const [form, setForm] = useState({ name: "", age: "",email: "",department: "",phone: "",address: "",year: "" });
  const [people, setPeople] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", age: "",email: "",department: "",phone: "",address: "",year: ""  });

  // 🔹 Load students
  async function load() {
    const res = await axios.get(`${API}/`);
    setPeople(res.data);
  }

  useEffect(() => { load(); }, []);

  // 🔹 Add student
  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.age ||!form.email ||!form.department ||!form.phone ||!form.address ||!form.year) {
      return alert("Enter name and age and email and department and phone and address and year");
    }

    await axios.post(`${API}/`, {
      name: form.name,
      age: Number(form.age),
      email:(form.email),
      department:(form.department),
      phone:Number(form.phone),
      address:(form.address),
      year:Number(form.year)



    });

    setForm({ name: "", age: "",email: "",department: "",phone: "",address: "",year: ""  });
    load();
  }

  // 🔹 Start editing
  function startEdit(p) {
    setEditId(p._id);
    setEditForm({ name: p.name, age: p.age, email: p.email, department: p.department, phone: p.phone, address: p.address, year:p.year  });
  } 

  // 🔹 Cancel editing
  function cancelEdit() {
    setEditId(null);
  }

  // 🔹 Save edited student
  async function saveEdit(id) {
    if (!editForm.name || !editForm.age ||!editForm.email ||!editForm.department ||!editForm.phone ||!editForm.address ||!editForm.year) {
      return alert("Fill both fields");
    }

    const res = await axios.put(`${API}/${id}`, {
      name: editForm.name,
      age: Number(editForm.age),
      email:(editForm.email),
      department:(editForm.department),
      phone:Number(editForm.phone),
      address:(editForm.address),
      year:Number(editForm.year)

    });

    const updatedPeople = people.map((p) =>
      p._id === id ? res.data : p
    );

    setPeople(updatedPeople);
    setEditId(null);
  }

  async function remove(id) {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter(s=>s._id !==id));
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="text-center mb-4">BIT Students List</h2>
          <hr />
          <form onSubmit={addPerson}>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter age"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              required
            />
            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter EMAIL"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter department"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              required
            />
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter Phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
            />
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter year"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              required
            />
            <button type="submit" className="btn btn-primary w-100">Create</button>
          </form>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col">
          <h3 className="mb-3">Students List</h3>
          {people.length === 0 ? (
            <p>No students found</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>EMAIL</th>
                  <th>DEPARTMENT</th>
                  <th>PHONE NUMBER</th>
                  <th>ADDRESS</th>
                  <th>YEAR</th>
                  <th style={{ width: "200px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p._id}>
                    {editId === p._id ? (
                      <>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            className="form-control"
                            value={editForm.age}
                            onChange={(e) => setEditForm({ ...editForm, age: e.target.value })}
                          />
                        </td>
                         <td>
                          <input
                            type="text"
                            className="form-control"
                            value={editForm.email}
                            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          />
                        </td>
                         <td>
                          <input
                            type="text"
                            className="form-control"
                            value={editForm.department}
                            onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                          />
                        </td>
                         <td>
                          <input
                            type="number"
                            className="form-control"
                            value={editForm.phone}
                            onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                          />
                        </td>
                         <td>
                          <input
                            type="text"
                            className="form-control"
                            value={editForm.address}
                            onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                          />
                        </td>
                         <td>
                          <input
                            type="number"
                            className="form-control"
                            value={editForm.year}
                            onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}
                          />  
                        </td>
                        <td>
                          <button className="btn btn-success me-2" onClick={() => saveEdit(p._id)}>Save</button>
                          <button className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.email}</td>
                        <td>{p.department}</td>
                        <td>{p.phone}</td>
                        <td>{p.address}</td>
                        <td>{p.year}</td>

                        <td>
                          <button className="btn btn-warning" onClick={() => startEdit(p)}>Edit</button>
                          <button className='btn btn-danger' onClick={()=>remove(p._id) }>DELETE</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
