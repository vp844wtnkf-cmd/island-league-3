"use client";

import { useState } from "react";

export default function Home() {
  const [nickname, setNickname] = useState("");
  const [comune, setComune] = useState("");

  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #071b35, #123f67)",
      color: "white",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "25px",
      fontFamily: "Arial"
    }}>
      <h1>ISLAND LEAGUE</h1>
      <p>La sfida tra i comuni della Sardegna!</p>

      <div style={{
        background: "white",
        color: "#12304d",
        padding: "25px",
        borderRadius: "18px",
        width: "100%",
        maxWidth: "380px"
      }}>
        <h2>Entra nella competizione</h2>

        <input
          placeholder="Scegli il tuo nickname"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />

        <input
          placeholder="Scrivi il tuo comune"
          value={comune}
          onChange={(e) => setComune(e.target.value)}
        />

        <button
          onClick={() => alert("Benvenuto su Island League!")}
        >
          ENTRA NEL GIOCO
        </button>
      </div>

      <p>Sfida gli altri comuni. Conquista la Sardegna!</p>
    </main>
  );
}
