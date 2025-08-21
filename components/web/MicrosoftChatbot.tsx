import React, { useState } from "react";

const WebChatWidget = () => {
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [userName, setUserName] = useState("");

  const handleChatClick = () => {
    setShowNamePrompt(true);
  };

  const openChatWithName = () => {
    if (!userName.trim()) {
      alert("Please enter your name to start the chat");
      return;
    }

    // Get user information with the entered name
    const userInfo = {
      name: userName.trim(),
      email: `${userName.toLowerCase().replace(/\s+/g, "")}@customer.weels.ai`, // Generated email
      userId: "weels-user-" + Date.now(),
      source: "weels-website",
    };

    // Build chat URL with user parameters
    const baseUrl =
      "https://customerconnect.teams.usercontent.microsoft/customer-service-chatbot";
    const urlParams = new URLSearchParams({
      environmentId: "b91c786b-4896-eb96-9d67-d2725892a91b",
      displayName: userInfo.name,
      userPrincipalName: userInfo.email,
      userId: userInfo.userId,
      context: JSON.stringify({
        source: userInfo.source,
        website: "weels.ai",
        userName: userInfo.name,
        timestamp: new Date().toISOString(),
      }),
    });

    const chatUrl = `${baseUrl}?${urlParams.toString()}`;

    // Open chat in a new window with optimal size
    const features =
      "width=500,height=700,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no";
    window.open(chatUrl, "_blank", features);

    // Reset the form
    setShowNamePrompt(false);
    setUserName("");
  };

  const cancelNamePrompt = () => {
    setShowNamePrompt(false);
    setUserName("");
  };

  return (
    <div style={webStyles.container}>
      {!showNamePrompt ? (
        /* Chat Button - Opens Name Prompt */
        <button
          style={webStyles.chatButton}
          onClick={handleChatClick}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05) translateY(-2px)";
            e.currentTarget.style.backgroundColor = "#5a5fc7";
            e.currentTarget.style.boxShadow =
              "0 6px 20px rgba(98, 100, 167, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1) translateY(0)";
            e.currentTarget.style.backgroundColor = "#6264A7";
            e.currentTarget.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
          }}
        >
          💬 Chat with us
        </button>
      ) : (
        /* Name Input Prompt */
        <div style={webStyles.namePrompt}>
          <div style={webStyles.promptHeader}>
            <h3 style={webStyles.promptTitle}>Start Chat</h3>
            <button style={webStyles.closeButton} onClick={cancelNamePrompt}>
              ✕
            </button>
          </div>

          <div style={webStyles.promptContent}>
            <p style={webStyles.promptText}>
              Please enter your name to start the chat:
            </p>

            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
              style={webStyles.nameInput}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  openChatWithName();
                }
              }}
              autoFocus
            />

            <div style={webStyles.promptButtons}>
              <button style={webStyles.cancelButton} onClick={cancelNamePrompt}>
                Cancel
              </button>
              <button
                style={webStyles.startChatButton}
                onClick={openChatWithName}
              >
                Start Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Styles ---

const webStyles = {
  container: {
    position: "relative" as const,
    width: "100%",
    height: "100%",
    zIndex: 1000,
  },
  chatButton: {
    backgroundColor: "#6264A7",
    color: "white",
    border: "none",
    borderRadius: 25,
    padding: "12px 24px",
    fontSize: 16,
    fontWeight: "600" as const,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
    transition: "all 0.2s ease",
  },
  namePrompt: {
    position: "fixed" as const,
    bottom: 80,
    right: 20,
    width: 320,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
    border: "1px solid #e1e5e9",
    zIndex: 1001,
    overflow: "hidden",
  },
  promptHeader: {
    backgroundColor: "#6264A7",
    color: "white",
    padding: "12px 16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  promptTitle: {
    margin: 0,
    fontSize: 16,
    fontWeight: "600" as const,
  },
  closeButton: {
    backgroundColor: "transparent",
    border: "none",
    color: "white",
    fontSize: 16,
    cursor: "pointer",
    padding: "4px 8px",
    borderRadius: 4,
    transition: "background-color 0.2s ease",
  },
  promptContent: {
    padding: 20,
  },
  promptText: {
    margin: "0 0 16px 0",
    fontSize: 14,
    color: "#333",
    lineHeight: "1.4",
  },
  nameInput: {
    width: "100%",
    padding: "12px 16px",
    fontSize: 14,
    border: "1px solid #ddd",
    borderRadius: 8,
    marginBottom: 16,
    boxSizing: "border-box" as const,
    outline: "none",
    transition: "border-color 0.2s ease",
  },
  promptButtons: {
    display: "flex",
    gap: 12,
    justifyContent: "flex-end",
  },
  cancelButton: {
    backgroundColor: "#f5f5f5",
    color: "#666",
    border: "none",
    borderRadius: 6,
    padding: "10px 16px",
    fontSize: 14,
    cursor: "pointer",
    transition: "background-color 0.2s ease",
  },
  startChatButton: {
    backgroundColor: "#6264A7",
    color: "white",
    border: "none",
    borderRadius: 6,
    padding: "10px 16px",
    fontSize: 14,
    fontWeight: "600" as const,
    cursor: "pointer",
    transition: "background-color 0.2s ease",
  },
};

export default WebChatWidget;
