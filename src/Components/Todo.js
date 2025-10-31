import React, { useEffect, useState } from "react";
import { FiEdit } from "react-icons/fi";
import { MdDelete } from "react-icons/md";

const Todo = () => {
  const [inputdata, setinputdata] = useState("");
  const [arraydata, setarraydata] = useState(() => {
    const savedTodos = localStorage.getItem("todo");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [editindex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(arraydata));
  }, [arraydata]);

  const handlechange = (e) => {
    setinputdata(e.target.value);
  };

  const handlesubmit = () => {
    if (inputdata.trim() === "") return alert("please enter name first");

    if (editindex !== null) {
      const updatedata = arraydata.map((item, index) =>
        index === editindex ? inputdata : item
      );
      setarraydata(updatedata);
      setEditIndex(null);
    } else {
      setarraydata([...arraydata, inputdata]);
    }

    setinputdata("");
  };

  const handledelete = (key) => {
    const filterdata = arraydata.filter((_, index) => index !== key);
    setarraydata(filterdata);
  };

  const handleedit = (key) => {
    setinputdata(arraydata[key]);
    setEditIndex(key);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "20px",
          width: "350px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#333",
            fontFamily: "Poppins, sans-serif",
          }}
        >
       TODO LIST
        </h2>

        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <input
            type="text"
            value={inputdata}
            onChange={handlechange}
            placeholder="Enter your name..."
            style={{
              flex: 1,
              padding: "10px 15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "14px",
            }}
          />
          <button
            onClick={handlesubmit}
            style={{
              padding: "10px 18px",
              border: "none",
              borderRadius: "10px",
              background:
                editindex !== null
                  ? "gray"
                  : "black",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s ease",
            }}
          >
            {editindex !== null ? "Update" : "Add"}
          </button>
        </div>

   
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {arraydata.length > 0 ? (
            arraydata.map((value, index) => (
              <div
                key={index}
                style={{
                  background: "black",
                  borderRadius: "12px",
                  padding: "12px 15px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  color: "#fff",
                  fontWeight: "500",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  transition: "transform 0.2s ease",
                }}
              >
                <span>{value}</span>
                <div style={{ display: "flex", gap: "15px", fontSize: "18px" }}>
                  <FiEdit
                    style={{ cursor: "pointer" }}
                    onClick={() => handleedit(index)}
                  />
                  <MdDelete
                    style={{ cursor: "pointer", color: "#ff4d4d" }}
                    onClick={() => handledelete(index)}
                  />
                </div>
              </div>
            ))
          ) : (
            <p
              style={{
                textAlign: "center",
                color: "#888",
                fontStyle: "italic",
              }}
            >
              No Name Yet. Add One!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Todo;
