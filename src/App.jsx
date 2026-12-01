import React, { useState, useEffect } from "react";
import List from "./List.jsx";
import Alert from "./Alert.jsx";
import "./App.css";

const getLocalStorage = () => {
    let list = localStorage.getItem("list");

    if (list) {
        return JSON.parse(list);
    } else {
        return [];
    }
};

function App() {
  const [name, setName] = useState("");
  const [list, setList] = useState(getLocalStorage);
  const [isEditing, setIsEditing] = useState(false);
  const [editID, setEditID] = useState(null);

  const [alert, setAlert] = useState({
    show: false,
    msg: "",
    type: ""
  });

  const showAlert = (show = false, type = "", msg = "") => {
    setAlert({ show, type, msg });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      showAlert(true, "danger", "Please enter values");

    } else if (isEditing) {
      setList(
        list.map((item) => {
          if (item.id === editID) {
            return { ...item, title: name };
          }

          return item;
        })
      );

      setName("");
      setEditID(null);
      setIsEditing(false);

      showAlert(true, "success", "Task edited");

    } else {
      showAlert(true, "success", "Task added to the list");

      const newItem = {
        id: new Date().getTime().toString(),
        title: name
      };

      setList([...list, newItem]);
      setName("");
    }
  };

  const clearList = () => {
    showAlert(true, "danger", "Empty list");
    setList([]);
    setName("");
    setEditID(null);
    setIsEditing(false);
  };

  const removeItem = (id) => {
    showAlert(true, "danger", "Task removed");

    setList(list.filter((item) => item.id !== id));

    if (editID === id) {
      setName("");
      setEditID(null);
      setIsEditing(false);
    }
  };
  const editItem = (id) => {
    const specificItem = list.find((item) => item.id === id);

    setIsEditing(true);
    setEditID(id);
    setName(specificItem.title);
  };
  useEffect(() => {
    if (alert.show) {
      const timeout = setTimeout(() => {
        setAlert({
          show: false,
          type: "",
          msg: ""
        });
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [alert]);

  useEffect(() => {
    localStorage.setItem("list", JSON.stringify(list));
}, [list]);

  return (
    <section className="section-center">
      <form
        className="grocery-form"
        onSubmit={handleSubmit}
      >
        {alert.show && <Alert {...alert} />}

        <h3>TODO List</h3>

        <div className="form-control">
          <input
            type="text"
            className="grocery"
            placeholder="e.g. pass the exam"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button
            type="submit"
            className="submit-btn"
          >
            {isEditing ? "Edit" : "Submit"}
          </button>
        </div>
      </form>

      {list.length > 0 && (
        <div className="grocery-container">
          <List
            items={list}
            removeItem={removeItem}
            editItem={editItem}
          />

          <button
            className="clear-btn"
            onClick={clearList}
          >
            Clear Items
          </button>
        </div>
      )}
    </section>
  );
}

export default App;