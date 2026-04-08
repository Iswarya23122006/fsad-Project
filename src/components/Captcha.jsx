import React, { useState, useEffect, useRef } from "react";

const Captcha = ({ onValidate }) => {
  const [captchaText, setCaptchaText] = useState("");
  const [inputVal, setInputVal] = useState("");
  const canvasRef = useRef(null);

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    let text = "";
    for (let i = 0; i < 6; i++) {
        text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(text);
    setInputVal("");
    if (onValidate) onValidate(false); 
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  useEffect(() => {
    if (!captchaText || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw noise lines
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = `rgba(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255}, 0.3)`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineWidth = Math.random() * 2;
      ctx.stroke();
    }

    // Draw small noise dots
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = `rgba(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255}, 0.5)`;
      ctx.beginPath();
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Draw Text with rotation and curved styling
    ctx.font = "bold 28px 'Courier New', monospace";
    ctx.textBaseline = "middle";
    
    const colors = ["#e83e8c", "#dc3545", "#d63384", "#6f42c1", "#c71585"];
    
    for (let i = 0; i < captchaText.length; i++) {
      const char = captchaText[i];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      const x = 20 + i * 22;
      const y = canvas.height / 2 + (Math.random() * 12 - 6);
      const angle = (Math.random() - 0.5) * 0.6; // random rotation
      
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.fillText(char, 0, 0);
      ctx.rotate(-angle);
      ctx.translate(-x, -y);
    }
  }, [captchaText]);

  const handleChange = (e) => {
    const val = e.target.value;
    setInputVal(val);
    if (onValidate) {
      onValidate(val === captchaText);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "center", marginBottom: "20px", background: "#f8f9fa", padding: "15px", borderRadius: "8px", border: "1px solid #edf2f7" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <canvas ref={canvasRef} width="160" height="50" style={{ border: "1px solid #dee2e6", borderRadius: "6px", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}></canvas>
        <button 
          onClick={(e) => { e.preventDefault(); generateCaptcha(); }} 
          type="button" 
          style={{ padding: "10px 15px", width: "auto", margin: "0", background: "#f1f5f9", color: "#475569", border: "1px solid #cbd5e1" }}
          title="Refresh Captcha"
        >
          ↻
        </button>
      </div>
      <input 
        type="text" 
        placeholder="Enter verification code" 
        value={inputVal}
        onChange={handleChange}
        style={{ marginBottom: "0", textAlign: "center", letterSpacing: "2px", fontWeight: "bold" }}
      />
    </div>
  );
};

export default Captcha;
