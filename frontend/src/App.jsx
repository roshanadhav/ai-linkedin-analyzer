import { useState } from "react";
import axios from "axios";

function App() {
  const [url, SetUrl] = useState("");

  async function handelClick() {
    try {
      const res = await axios.post("http://localhost:8080/process", {
        url: url,
      });

      console.log(res);
      console.log(url);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(to right,rgb(27, 31, 39),rgb(17, 24, 39))",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "40px",
          borderRadius: "20px",
          width: "400px",
          boxShadow: "0px 10px 30px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            marginBottom: "25px",
            color: "#111827",
          }}
        >
          LinkedIn Profile Analyzer
        </h1>

        <input
          type="text"
          placeholder="Enter URL"
          onChange={(e) => {
            SetUrl(e.target.value);
          }}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            outline: "none",
            fontSize: "16px",
            marginBottom: "20px",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={handelClick}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "10px",
            background: "#2563eb",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "#1d4ed8";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "#2563eb";
          }}
        >
          Analyze Profile
        </button>
      </div>
    </div>
  );
}

export default App;