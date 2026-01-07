import "./item-manager-app.css"
import { useState, useRef } from "react";

// Icons [cite: 108-111]
import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager () {
  const [items, setItems] = useState([]); // Criteria 1 [cite: 135]
  const [errorMsg, setErrorMsg] = useState(""); // Criteria 4 [cite: 138]

  // Required ref for name input [cite: 87]
  const itemName = useRef(null);

  // Form state
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const getCategoryIcon = (catName) => {
    if (catName === "Stationary") return stationaryLogo; // Criteria 2 [cite: 136]
    if (catName === "Kitchenware") return kitchenwareLogo; // Criteria 2 [cite: 136]
    if (catName === "Appliance") return applianceLogo; // Criteria 2 [cite: 136]
    return null;
  };

  const handleAddItem = () => {
    const nameVal = itemName.current.value.trim();
    const priceVal = parseFloat(price);

    // Criteria 3: Validation [cite: 137]
    if (!nameVal) {
      setErrorMsg("Item name must not be empty"); // [cite: 101]
      return;
    }
    const isDuplicate = items.some(i => i.name.toLowerCase() === nameVal.toLowerCase());
    if (isDuplicate) {
      setErrorMsg("Item must not be duplicated"); // [cite: 102]
      return;
    }
    if (!category) {
      setErrorMsg("Please select a category"); // [cite: 103]
      return;
    }
    if (price === "" || priceVal < 0) {
      setErrorMsg("Price must not be less than 0"); // [cite: 104]
      return;
    }

    setErrorMsg(""); // Clear errors

    // Criteria 6: Auto-ID [cite: 140]
    const nextId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;

    const newItem = {
      id: nextId,
      name: nameVal,
      category: category,
      price: priceVal.toFixed(2),
    };

    setItems([...items, newItem]); // Criteria 1: Add [cite: 135]

    // Reset Form
    itemName.current.value = "";
    setCategory("");
    setPrice("");
  };

  const handleDelete = (idToDelete) => {
    setItems(items.filter(i => i.id !== idToDelete)); // Criteria 1: Delete [cite: 135]
  };

  return (
    <>
      <div id="h1">Item Management</div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td><img src={getCategoryIcon(item.category)} alt={item.category} width="25" /></td>
                <td>{item.price}</td>
                <td>
                  <img src={deleteLogo} alt="Delete" onClick={() => handleDelete(item.id)} style={{cursor:'pointer'}} width="20" />
                </td>
              </tr>
            ))}
            {/* Criteria 5: Form as part of table [cite: 139] */}
            <tr>
              <td></td>
              <td><input ref={itemName} type="text" /></td>
              <td>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="" disabled>Select Category</option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td><input type="number" value={price} onChange={(e) => setPrice(e.target.value)} /></td>
              <td><button onClick={handleAddItem}>Add Item</button></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="error-message">
         <span style={{ color: 'red' }}>{errorMsg}</span>
      </div>
    </>
  );
}
export default ItemManager;