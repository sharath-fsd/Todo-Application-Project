import React, { useState } from "react";
import Shop from "./Shop";
import { CiTrash } from "react-icons/ci";
import { LiaEditSolid } from "react-icons/lia";
import { IoIosSave } from "react-icons/io";
import { MdAddComment } from "react-icons/md";

const Content = ({ user }) => {
  let [items, setItem] = useState([
    { id: 1, label: "Html & Css", checked: true },
    { id: 2, label: "JS", checked: true },
    { id: 3, label: "Ract ", checked: false },
  ]);
  let [newItem, setNewItem] = useState("");
  let [isEditing, setIsEditing] = useState(false);
  let [currentEleId , setCurrentEleId] = useState(null)

  let handelChecked = (id) => {
    let newListItem = items.map((item) => {
      return item.id === id ? { ...item, checked: !item.checked } : item;
    });

    setItem(newListItem);
    
    
  };

   let handelAddorSaveItem = () => {

  if (isEditing){ 
    let newListItems = items.map( (item) => {
      return item.id === currentEleId ? {...item, label: newItem} :item
    })
     setItem(newListItems)
     setCurrentEleId(null)
     setNewItem( "")
     setIsEditing(false)
  }
  else{
    setItem( [...items , {id:items.length +1,label : newItem , checked : false }])
    setNewItem( "")

  }
  } 

  let handelupdate = (id) => {

    let listItem = items.find( item => item.id === id)

    setNewItem(listItem.label)

    setIsEditing(true);

    setCurrentEleId(id )
  };

  let handelDelete = (id) => {
    let newItems = items
      .filter((item) => item.id !== id)
      .map((item, index) => {
        return { ...item, id: index + 1 };
      });

    setItem(newItems);
  };

 
  
  return (
    <main>
      {/* <Shop/> */}

      <div>
        <input
          type="text"
          value={newItem}
          placeholder="Add New Item"
          onChange={(e) => {
            setNewItem(e.target.value);
          }}
        />
        <button onClick={ handelAddorSaveItem}>  {isEditing ? <IoIosSave color="green " /> :<MdAddComment color="blue"/>}</button>
      </div>

      <ul>
        {items.map((item) => {
          return (
            <li key={item.id} className="items">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => handelChecked(item.id)}
              />

              <label> {item.label}</label>
              <LiaEditSolid id = "edit" role="button" tabIndex={0} onClick={ ()=> handelupdate(item.id)} />

              <CiTrash id ="delete"
                role="button"
                tabIndex={0}
                onClick={() => handelDelete(item.id)}
              />
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Content;
