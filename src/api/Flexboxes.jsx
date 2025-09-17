import React from "react";
export function Flexboxes(){
const styles = {
  container: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    flexWrap: "wrap",
    padding: "20px",
    gap: "20px",
  },
  box: {
    background: "#f5f5f5",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    width: "200px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  img: {
    width: "100px",
    height: "100px",
    marginBottom: "10px",
    borderRadius: "8px",
    objectFit: "cover",
  },
};


  return (
    <div style={styles.container}>
      {/* Box 1 */}
      <div style={styles.box}>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe0Zo-i7rzXRWwfIKJQ91aHScten8bpSq7ug&s"
          alt="Box 1"
          style={styles.img}
        />
        <h2>Oily Skin</h2>
        <p>⚠ Alert: Buy for Oily Skin</p>
      </div>

      {/* Box 2 */}
      <div style={styles.box}>
        <img
          src="https://www.hushla.net/wp-content/uploads/2023/09/get-rid-of-dry-skin-with-effective-treatments-Los-Angeles.jpg"
          alt="Box 2"
          style={styles.img}
        />
        <h2>Dry Skin</h2>
        <p>⚠ Alert: Buy for Dry Skin</p>
      </div>

      {/* Box 3 */}
      <div style={styles.box}>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy32ENwN6ZYdqxxiPxF_-hC6mUNcIF5aGQHQ&s"
          alt="Box 3"
          style={styles.img}
        />
        <h2>Sensitive Skin</h2>
        <p>⚠ Alert: Buy for Sensitive Skin</p>
      </div>

      {/* Box 4 */}
      <div style={styles.box}>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHqm5Z_PFp-BA0TlT4WVfzUmPfm8_-GRgIEA&s"
          alt="Box 4"
          style={styles.img}
        />
        <h2>Combinational Skin</h2>
        <p>⚠ Alert: Buy for Combinational Skin</p>
      </div>
    </div>
  );
}
