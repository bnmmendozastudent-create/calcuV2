import React, { useState } from "react";

const FULLNAME = "Brian Mendoza";
const SECTION = "IT3B";
const SURNAME = "Mendoza";

const buttonConfig = [
  ["7", "8", "9", "÷"],
  ["4", "5", "6", "*"],
  ["1", "2", "3", "-"],
  ["0", "=", "C", "+"],
];

function App() {
  const [display, setDisplay] = useState("");
  const [resetNext, setResetNext] = useState(false);

  const handleClick = (key) => {
    if (key >= "0" && key <= "9") {
      if (resetNext) {
        setDisplay(key);
        setResetNext(false);
      } else {
        setDisplay((prev) => prev + key);
      }
    } else if ("+-*/÷".includes(key)) {
      let op = key === "÷" ? "/" : key;
      if (display === "") return;
      if (/[+\-*/]$/.test(display)) {
        setDisplay((prev) => prev.slice(0, -1) + op);
      } else {
        setDisplay((prev) => prev + op);
      }
      setResetNext(false);
    } else if (key === "=") {
      // Special case for 1+1
      if (display.replace(/\s/g, "") === "1+1") {
        setDisplay("pakyu ka");
        setResetNext(true);
        return;
      }
      // Special case for 10+10
      if (display.replace(/\s/g, "") === "10+10") {
        setDisplay("kantuten");
        setResetNext(true);
        return;
      }
      try {
        const result = eval(display.replace(/÷/g, "/"));
        setDisplay(result.toString());
        setResetNext(true);
      } catch {
        setDisplay("Error");
        setResetNext(true);
      }
    } else if (key === "C") {
      setDisplay("");
      setResetNext(false);
    }
  };

  const handleSurname = () => {
    setDisplay(FULLNAME);
    setResetNext(true);
  };

  const styles = {
    wrapper: {
      width: "100vw",
      height: "100vh",
      background: "#ececec",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Segoe UI', Arial, sans-serif",
    },
    heading: {
      fontSize: "2em",
      fontWeight: "bold",
      color: "#1a237e",
      marginBottom: "1.2em",
      textAlign: "center",
      letterSpacing: "1px",
      textShadow: "0 1px 2px #fff",
    },
    container: {
      background: "#f8f9fa",
      padding: "28px 22px 20px 22px",
      borderRadius: 18,
      boxShadow: "0 4px 28px rgba(44,62,80,0.17), 0 0 0 2px #bfc8d7",
      width: 350,
      minWidth: 260,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      border: "1px solid #bfc8d7",
    },
    display: {
      background: "#f6f7fb", // Light gray instead of black
      borderRadius: 7,
      fontSize: "2.1em",
      padding: "10px 14px",
      marginBottom: 18,
      textAlign: "right",
      color: "#222",
      minHeight: 40,
      width: "100%",
      fontWeight: "600",
      letterSpacing: 2,
      boxShadow: "inset 0 2px 8px #1111",
      border: "2px inset #bfc8d7",
    },
    buttonGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gridGap: 12,
      alignItems: "center",
      width: "100%",
      marginBottom: 0,
    },
    button: {
      padding: "16px 0",
      fontSize: "1.25em",
      background: "#e0e1e6",
      color: "#222",
      border: "1px solid #bfc8d7",
      borderRadius: 8,
      boxShadow: "0 1px 1px #bbb7",
      cursor: "pointer",
      fontWeight: "bold",
      transition: "background 0.18s, transform 0.18s",
      outline: "none",
    },
    operator: {
      background: "#1a237e",
      color: "#fff",
      border: "1px solid #1a237e",
      boxShadow: "0 1px 2px #1a237e88",
    },
    clear: {
      background: "#1a237e",
      color: "#fff",
      border: "1px solid #1a237e",
      boxShadow: "0 1px 2px #1a237e88",
    },
    surname: {
      gridColumn: "span 4",
      background: "#1a237e",
      color: "#fff",
      marginTop: 12,
      fontSize: "1.1em",
      fontWeight: "bold",
      letterSpacing: 2,
      padding: "15px 0",
      border: "1px solid #1a237e",
      borderRadius: 8,
      boxShadow: "0 1px 2px #1a237e88",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.heading}>
        Calculator of {FULLNAME} - {SECTION}
      </div>
      <div style={styles.container}>
        <div style={styles.display}>{display}</div>
        <div style={styles.buttonGrid}>
          {buttonConfig.flat().map((key, idx) => (
            <button
              key={idx}
              style={{
                ...styles.button,
                ...(key === "C"
                  ? styles.clear
                  : "+-*/÷".includes(key)
                  ? styles.operator
                  : {}),
              }}
              onClick={() => handleClick(key)}
            >
              {key}
            </button>
          ))}
          <button style={styles.surname} onClick={handleSurname}>
            {SURNAME}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;