import { useState, useEffect } from "react";
import { db } from "./config/firebase";
import { collection, getDocs } from "firebase/firestore";
function App() {
  const [produk, setProduk] = useState([]);
  const [pesan, setPesan] = useState("");
  async function ambilProduk() {
    try {
      const snapshot = await getDocs(collection(db, "produk"));
      const data = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setProduk(data);
    } catch (error) {
      setPesan(error.message);
    }
  }
  useEffect(() => {
    ambilProduk();
  }, []);
  return (
    <div style={{ padding: "30px" }}>
      <h1>E-Commerce Firebase</h1>
      <p>Cloud Firestore - NoSQL</p>
      <p>{pesan}</p>
      {produk.map((item) => (
        <div key={item.id}>
          <h3>{item.nama_produk}</h3>
          <p>
            Harga: Rp
            {Number(item.harga).toLocaleString("id-ID")}
          </p>
          <p>Stok: {item.stok}</p>
          <p>Kategori: {item.kategori}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
export default App;
