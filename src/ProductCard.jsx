import React from "react";
import "./ProductCard.css";

function ProductCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
      <p className="price">₹{props.price}</p>
      <p className={props.inStock ? "in-stock" : "out-stock"}>
        {props.inStock ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
}

export default ProductCard;
