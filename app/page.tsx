"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [nickname, setNickname] = useState("");
  const [comune, setComune] = useState("");
  const [messaggio, setMessaggio] = useState("");

  async function registraGiocatore() {
    if (!nickname.trim() || !comune.trim()) {
      setMessaggio("Inserisci nickname e comune.");
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .insert({
        nickname: nickname.trim(),
        comune: comune.trim(),
      });

    if (error) {
      setMessaggio("Errore: " + error.message);
      return;
    }

    setMessaggio("Registrazione completata!");
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#101827",
      color: "white",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "Arial"
    }}>
      <h1>ISLAND LEAGUE</h1>
      <p>La sfida tra tutti i comuni della Sardegna!</p>

      <input
        placeholder="Scegli il tuo nickname"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
        style={{ padding: "14px", margin: "8px", width: "100%", maxWidth: "320px" }}
      />

      <input
        placeholder="Scrivi il tuo comune"
        value={comune}
        onChange={(e) => setComune(e.target.value)}
        style={{ padding: "14px", margin: "8px", width: "100%", maxWidth: "320px" }}
      />

      <button
        onClick={registraGiocatore}
        style={{ padding: "14px 28px", marginTop: "12px", cursor: "pointer" }}
      >
        REGISTRATI
      </button>

      <p>{messaggio}</p>
    </main>
  );
}
