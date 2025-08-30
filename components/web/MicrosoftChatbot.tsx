import React, { useState } from "react";

const WebChatWidget = () => {
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const handleChatClick = () => {
    setShowNamePrompt(true);
  };

  const openChatWithName = () => {
    if (!firstName.trim() || !lastName.trim()) {
      alert("Please enter both your first and last name to start the chat");
      return;
    }

    // Build user info
    const userInfo = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      fullName: `${firstName.trim()} ${lastName.trim()}`,
      email: `${firstName.toLowerCase().replace(/\s+/g, "")}.${lastName
        .toLowerCase()
        .replace(/\s+/g, "")}@customer.weels.ai`,
      userId: "weels-" + Date.now(), // keep unique id for tracking
      source: "weels-website",
    };

    // Build chat URL with "Customer [First Name] [Last Name]" format
    const baseUrl =
      "https://customerconnect.teams.usercontent.microsoft/customer-service-chatbot";
    const urlParams = new URLSearchParams({
      environmentId: "b91c786b-4896-eb96-9d67-d2725892a91b",
      displayName: `Customer ${userInfo.firstName} ${userInfo.lastName}`, // 👈 shows as "Customer [First Name] [Last Name]" in Teams
      userId: userInfo.userId, // 👈 tracking id (hidden in UI)
      conversationTitle: `Customer ${userInfo.firstName} ${userInfo.lastName}`, // 👈 sets the group name in Teams
      context: JSON.stringify({
        source: userInfo.source,
        website: "weels.ai",
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        fullName: userInfo.fullName,
        userEmail: userInfo.email,
        timestamp: new Date().toISOString(),
        authenticatedUser: {
          id: userInfo.userId,
          displayName: `Customer ${userInfo.firstName} ${userInfo.lastName}`, // 👈 forces Teams to use "Customer [First Name] [Last Name]" format
        },
        conversationTitle: `Customer ${userInfo.firstName} ${userInfo.lastName}`, // 👈 additional context for group name
      }),
    });

    const chatUrl = `${baseUrl}?${urlParams.toString()}`;

    // Open chat in popup
    const features =
      "width=500,height=700,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no";
    window.open(chatUrl, "_blank", features);

    // Reset
    setShowNamePrompt(false);
    setFirstName("");
    setLastName("");
  };

  const cancelNamePrompt = () => {
    setShowNamePrompt(false);
    setFirstName("");
    setLastName("");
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
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              style={webStyles.nameInput}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  openChatWithName();
                }
              }}
              autoFocus
            />

            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              style={webStyles.nameInput}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  openChatWithName();
                }
              }}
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
