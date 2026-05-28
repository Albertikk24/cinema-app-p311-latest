import { useNavigate } from "react-router-dom";
import { useIsMobile } from "../hooks/useMediaQuery";
import { Background } from "../components/background";
import { useState } from "react";

export const Contacts = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [copied, setCopied] = useState(false);

  const handleBackClick = () => {
    navigate("/");
  };

  const handleTgClick = () => {
    window.open("https://t.me/Albert_ikk", "_blank");
  };

  const handleGitClick = () => {
    window.open("https://github.com/", "_blank");
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:albert@maxcinema.ru";
  };

  const handlePhoneClick = () => {
    window.location.href = "tel:+79123456789";
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isMobileSize = useIsMobile();
  const containerWidth = isMobileSize ? "95%" : "60%";
  const fontSize = isMobileSize ? "16px" : "18px";

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)",
      }}
      className="position-relative"
    >
      <Background />

      {/* Кнопка назад */}
      <button
        style={{
          position: "absolute",
          left: "20px",
          top: "20px",
          zIndex: 10,
        }}
        onClick={handleBackClick}
        className="back-btn"
        aria-label="Назад"
      >
        ←
      </button>

      {/* Контент */}
      <div
        style={{
          paddingTop: "80px",
          paddingBottom: "60px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100dvh",
        }}
      >
        <div
          style={{
            width: containerWidth,
            maxWidth: "500px",
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
            borderRadius: "24px",
            padding: isMobileSize ? "30px 20px" : "40px",
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Заголовок */}
          <div className="text-center mb-4">
            <div
              style={{
                width: "80px",
                height: "80px",
                backgroundColor: "#0d6efd",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                boxShadow: "0 0 20px rgba(13, 110, 253, 0.5)",
              }}
            >
              <svg
                width="40"
                height="40"
                fill="white"
                viewBox="0 0 16 16"
              >
                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4Zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10Z"/>
              </svg>
            </div>
            <h1
              style={{
                fontSize: isMobileSize ? "32px" : "42px",
                fontWeight: "bold",
                background: "linear-gradient(135deg, #fff 0%, #0d6efd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "8px",
              }}
            >
              Контакты
            </h1>
            <p style={{ color: "#aaa", fontSize: "14px" }}>
              Свяжитесь с нами любым удобным способом
            </p>
          </div>

          {/* Разработчик */}
          <div
            style={{
              backgroundColor: "rgba(13, 110, 253, 0.15)",
              borderRadius: "16px",
              padding: "20px",
              marginBottom: "24px",
              textAlign: "center",
              border: "1px solid rgba(13, 110, 253, 0.3)",
            }}
          >
            <span
              style={{
                fontSize: "14px",
                color: "#0d6efd",
                textTransform: "uppercase",
                letterSpacing: "2px",
              }}
            >
              Разработчик
            </span>
            <h2
              style={{
                fontSize: isMobileSize ? "24px" : "28px",
                marginTop: "8px",
                marginBottom: "4px",
              }}
            >
              Альберт Иккерт
            </h2>
            <p style={{ color: "#888", fontSize: "14px" }}>
              Full-stack разработчик
            </p>
          </div>

          {/* Контактная информация */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {/* Telegram */}
            <div
              onClick={handleTgClick}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "16px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.transform = "translateX(5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  backgroundColor: "#0088cc",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="24" height="24" fill="white" viewBox="0 0 16 16">
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8.287 5.906c-.778.324-2.334.994-4.666 2.01-.378.15-.577.298-.595.442-.03.243.275.339.69.47l.175.055c.408.133.958.288 1.243.294.26.006.549-.1.868-.32 2.179-1.471 3.304-2.214 3.374-2.23.05-.012.12-.026.166.016.047.041.042.12.037.141-.03.129-1.227 1.241-1.846 1.817-.193.18-.33.307-.358.336a.41.41 0 0 0-.1.133c-.09.25.194.535.575.853.407.34.724.53.749.55a.86.86 0 0 0 .514.157c.369 0 .667-.169.982-.478.315-.31.546-.69.657-1.084.11-.393.084-.806-.013-1.163-.097-.357-.29-.68-.575-.88-.285-.2-.63-.312-1.002-.312-.533 0-1.044.192-1.396.547zm-2.11 3.062c-.29.221-.535.353-.735.394-.2.04-.373.03-.52-.03-.146-.06-.263-.168-.34-.28-.078-.112-.117-.23-.117-.354 0-.123.04-.24.117-.354.077-.112.193-.22.34-.28.147-.06.32-.07.52-.03.2.041.445.173.735.394.29.221.445.461.445.65 0 .189-.155.43-.445.65z"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "bold", marginBottom: "4px" }}>Telegram</div>
                <div style={{ fontSize: "14px", color: "#aaa" }}>@Albert_ikk</div>
              </div>
              <svg width="20" height="20" fill="#aaa" viewBox="0 0 16 16">
                <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
              </svg>
            </div>

            {/* GitHub */}
            <div
              onClick={handleGitClick}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "16px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.transform = "translateX(5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  backgroundColor: "#333",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="22" height="22" fill="white" viewBox="0 0 16 16">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "bold", marginBottom: "4px" }}>GitHub</div>
                <div style={{ fontSize: "14px", color: "#aaa" }}>/Albertikk24</div>
              </div>
              <svg width="20" height="20" fill="#aaa" viewBox="0 0 16 16">
                <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
              </svg>
            </div>

            {/* Email */}
            <div
              onClick={handleEmailClick}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "16px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.transform = "translateX(5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  backgroundColor: "#ea4335",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="22" height="22" fill="white" viewBox="0 0 16 16">
                  <path d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H2zm.5 2h11a.5.5 0 0 1 .5.5v.5L8 8.293 2 5.5V4.5A.5.5 0 0 1 2.5 4z"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "bold", marginBottom: "4px" }}>Email</div>
                <div style={{ fontSize: "14px", color: "#aaa" }}>albertikk24@gmail.com</div>
              </div>
              <svg width="20" height="20" fill="#aaa" viewBox="0 0 16 16">
                <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
              </svg>
            </div>

            {/* Телефон */}
            <div
              onClick={handlePhoneClick}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "15px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "16px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.transform = "translateX(5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  backgroundColor: "#34b7f1",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="22" height="22" fill="white" viewBox="0 0 16 16">
                  <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328z"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "bold", marginBottom: "4px" }}>Телефон</div>
                <div style={{ fontSize: "14px", color: "#aaa" }}>+7 (123) 456-78-99</div>
              </div>
              <svg width="20" height="20" fill="#aaa" viewBox="0 0 16 16">
                <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
              </svg>
            </div>
          </div>

          {/* Копирайт */}
          <div
            style={{
              textAlign: "center",
              marginTop: "30px",
              paddingTop: "20px",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              fontSize: "12px",
              color: "#666",
            }}
          >
            © 2026 Max Cinema. Все права защищены.
          </div>
        </div>
      </div>

      {/* Уведомление о копировании */}
      {copied && (
        <div
          style={{
            position: "fixed",
            bottom: "30px",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#0d6efd",
            color: "white",
            padding: "12px 24px",
            borderRadius: "50px",
            fontSize: "14px",
            zIndex: 100,
            boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
          }}
        >
          Скопировано! 📋
        </div>
      )}
    </div>
  );
};