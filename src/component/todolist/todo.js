import React from "react";
import "./style.css";

// get the local storage data back
const getLocalData = () => {
  const lists = localStorage.getItem("mytodoList");
  if (lists) {
    return JSON.parse(lists); // Convert the string back to an array of objects
  } else {
    return [];
  }
};

const Todo = () => {
  // State for the current input value
  const [InputData, setInputData] = React.useState("");
  // State for the list of todo items
  const [Items, setItems] = React.useState(getLocalData());

  const [isEditItem, setIsEditItem] = React.useState("");

  const [toggleButton, setToggleButton] = React.useState(false);

  // Add item to list
  const additem = () => {
    if (!InputData.trim()) {
      alert("Please fill the data");
    } else if (InputData && toggleButton) {
      setItems(
        Items.map((curEle) => {
          if (curEle.id === isEditItem) {
            return { ...curEle, name: InputData.trim() };
          }
          return curEle;
        })
      );
          setInputData([]);
          setIsEditItem(null);
          setToggleButton(false);
    }else {
      const myNewItemData = {
        id: new Date().getTime().toString(), // Unique ID based on timestamp
        name: InputData.trim(), // Store the trimmed input value
      };
      setItems([...Items, myNewItemData]); // ... is the spread operator to create a new array with the new item
      setInputData("");
    }
  };

  // Edit an item by index
  const editItem = (index) => {
    const itemToEdit = Items.find((curEle) => {
      return curEle.id === index;
    });
    setInputData(itemToEdit.name);
    setIsEditItem(index);
    setToggleButton(true);
  };

  // Delete a single item by index
  const deleteItem = (index) => {
    const updatedItems = Items.filter((curEle) => {
      return curEle.id !== index;
    });
    setItems(updatedItems);
  };

  // Remove all items
  const removeAll = () => {
    setItems([]);
  };

  // Adding local storage functionality (optional)
  React.useEffect(() => {
    // In local storage  we can only add string data so we need to convert our array of objects into a string using JSON.stringify
    // And store data in key value format
    localStorage.setItem("mytodoList", JSON.stringify(Items));
  }, [Items]);

  // Allow adding via Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") additem();
  };

  return (
    <>
      <div className="main-div">
        <div className="child-div">
          {/* ── Header ── */}
          <figure>
            <img src="/images/todologo.svg" alt="todologo" />
            <figcaption>Add Your List Here ✌</figcaption>
          </figure>

          {/* ── Input Row ── */}
          <div className="add-items">
            <input
              type="text"
              placeholder="✍🏻 Add your task here..."
              value={InputData}
              onChange={(event) => setInputData(event.target.value)}
              onKeyDown={handleKeyDown}
            />
            {toggleButton ? (
              <i className="fas fa-edit add-icon" onClick={additem}></i>
            ) : (
              <i className="fas fa-plus add-icon" onClick={additem}></i>
            )}
          </div>

          {/* ── Items List ── */}
          <div className="showItems">
            {Items.length === 0 && (
              <p className="empty-hint">No tasks yet — add one above ✨</p>
            )}

            {Items.map((curEle) => (
              <div className="eachItem" key={curEle.id}>
                {/* Number badge */}
                <span className="item-number">{Items.indexOf(curEle) + 1}</span>

                {/* Task text */}
                <h3 className="item-text">{curEle.name}</h3>

                {/* Edit + Delete actions */}
                <div className="todo-btn">
                  <button
                    className="btn-edit"
                    title="Edit task"
                    onClick={() => editItem(curEle.id)}
                  >
                    <i className="far fa-edit"></i>
                  </button>
                  <button
                    className="btn-delete"
                    title="Delete task"
                    onClick={() => deleteItem(curEle.id)}
                  >
                    <i className="far fa-trash-alt"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ── Bottom Action Button ── */}
          <div className="bottomBtn">
            <button
              className="btn effect04"
              data-sm-link-text="Remove All"
              onClick={removeAll}
            >
              <span>Check List</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Todo;
