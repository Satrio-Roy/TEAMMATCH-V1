import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  Send,
  User,
  Sparkles,
  CheckCheck,
  Search,
  MessageSquare,
  Pin,
  Trash2,
} from "lucide-react";

export const ChatView = () => {
  const {
    currentProfile,
    allProfiles,
    conversations,
    messages,
    activeChatPartnerId,
    setActiveChatPartnerId,
    sendMessage,
    togglePinConversation,
    deleteConversation,
    setSelectedCandidate,
  } = useApp();

  const [messageText, setMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const messagesEndRef = useRef(null);

  // Potential chat partners: all students except current user
  const otherStudents = allProfiles.filter((p) => p.id !== currentProfile.id);

  // Filtered partners based on search & filterType
  const filteredStudents = otherStudents.filter((p) => {
    const matchesSearch =
      p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.studyProgram.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    const conv = conversations.find((c) => c.participantIds.includes(p.id));
    if (filterType === "pinned") {
      return Boolean(conv?.isPinned);
    }
    if (filterType === "unread") {
      const hasUnread = messages.some(
        (m) =>
          m.senderId === p.id &&
          m.conversationId.includes(currentProfile.id) &&
          !m.isRead,
      );
      return hasUnread;
    }
    return true;
  });

  // Sort partners so pinned conversations always float to top
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const convA = conversations.find((c) => c.participantIds.includes(a.id));
    const convB = conversations.find((c) => c.participantIds.includes(b.id));
    const pinA = convA?.isPinned ? 1 : 0;
    const pinB = convB?.isPinned ? 1 : 0;
    return pinB - pinA;
  });

  // Active chat partner (default to first or activeChatPartnerId)
  const activePartner =
    otherStudents.find((p) => p.id === activeChatPartnerId) || otherStudents[0];

  // Messages between current user and active partner
  const currentChatMessages = activePartner
    ? messages.filter(
        (m) =>
          (m.senderId === currentProfile.id &&
            m.conversationId.includes(activePartner.id)) ||
          (m.senderId === activePartner.id &&
            m.conversationId.includes(currentProfile.id)),
      )
    : [];

  // Scroll to bottom whenever messages or active partner change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentChatMessages.length, activePartner?.id]);

  const quickReplies = [
    "Halo! Tertarik kolaborasi di proyek ini?",
    "Bisa diskusi singkat mengenai role & jadwal?",
    "Portofolio kamu sangat pas dengan kriteria tim kami.",
  ];

  const handleSend = (e) => {
    if (e) e.preventDefault();
    if (!messageText.trim() || !activePartner) return;
    sendMessage(activePartner.id, messageText.trim());
    setMessageText("");
  };

  const handleQuickReply = (text) => {
    if (!activePartner) return;
    sendMessage(activePartner.id, text);
  };

  const handleSelectPartner = (partnerId) => {
    setActiveChatPartnerId(partnerId);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
        overflow: "hidden",
      }}
    >
      {/* Compact Page Header */}
      <div style={{ marginBottom: "12px", flexShrink: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            color: "var(--color-primary)",
            fontWeight: 700,
            fontSize: "12px",
            marginBottom: "2px",
          }}
        >
          <MessageSquare size={14} />
          <span>Komunikasi & Kolaborasi Tim</span>
        </div>
        <h1
          style={{
            fontSize: "22px",
            fontWeight: 800,
            letterSpacing: "-0.4px",
            lineHeight: 1.2,
          }}
        >
          Pesan & Diskusi Privat (1-on-1 Chat)
        </h1>
        <p
          style={{
            fontSize: "12.5px",
            color: "var(--color-text-secondary)",
            marginTop: "2px",
          }}
        >
          Koordinasikan pembagian peran, ketersediaan jadwal, dan detail
          pengerjaan proyek PJBL secara langsung.
        </p>
      </div>

      {/* Two Column Layout: Inbox List (Left) + Chat Room (Right) */}
      <div
        className="tm-card"
        style={{
          flex: 1,
          minHeight: 0,
          display: "grid",
          gridTemplateColumns: "310px 1fr",
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        {/* =================================================================== */}
        {/* LEFT COLUMN: DAFTAR PERCAKAPAN                                      */}
        {/* =================================================================== */}
        <div
          style={{
            borderRight: "1px solid var(--color-border)",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            minHeight: 0,
            overflow: "hidden",
            backgroundColor: "#FFFFFF",
          }}
        >
          {/* List Header + Search Box */}
          <div
            style={{
              padding: "12px 14px",
              borderBottom: "1px solid var(--color-border)",
              backgroundColor: "var(--color-surface-variant)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 800,
                  color: "var(--color-text-muted)",
                  letterSpacing: "0.04em",
                }}
              >
                DAFTAR PERCAKAPAN ({otherStudents.length})
              </span>
            </div>

            {/* Search Input */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 10px",
                borderRadius: "8px",
                backgroundColor: "#FFFFFF",
                border: "1px solid var(--color-border)",
              }}
            >
              <Search size={14} color="var(--color-text-muted)" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari rekan mahasiswa..."
                style={{
                  border: "none",
                  outline: "none",
                  fontSize: "12px",
                  width: "100%",
                  backgroundColor: "transparent",
                }}
              />
            </div>

            {/* Filter Chips */}
            <div style={{ display: "flex", gap: "4px", marginTop: "8px" }}>
              {["all", "unread", "pinned"].map((ft) => {
                const label =
                  ft === "all"
                    ? "Semua"
                    : ft === "unread"
                      ? "Belum Dibaca"
                      : "Disematkan";
                const isSelected = filterType === ft;
                return (
                  <button
                    key={ft}
                    onClick={() => setFilterType(ft)}
                    style={{
                      padding: "3px 9px",
                      borderRadius: "9999px",
                      border: isSelected
                        ? "1px solid var(--color-primary)"
                        : "1px solid var(--color-border)",
                      backgroundColor: isSelected
                        ? "var(--color-primary)"
                        : "#FFFFFF",
                      color: isSelected
                        ? "#FFFFFF"
                        : "var(--color-text-secondary)",
                      fontSize: "11px",
                      fontWeight: isSelected ? 700 : 500,
                      cursor: "pointer",
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Conversation Items */}
          <div style={{ overflowY: "auto", flex: 1, minHeight: 0 }}>
            {sortedStudents.length === 0 ? (
              <div
                style={{
                  padding: "24px 16px",
                  textAlign: "center",
                  fontSize: "12px",
                  color: "var(--color-text-muted)",
                }}
              >
                Tidak ditemukan rekan dengan filter ini.
              </div>
            ) : (
              sortedStudents.map((partner) => {
                const isSelected = activePartner?.id === partner.id;
                const conv = conversations.find((c) =>
                  c.participantIds.includes(partner.id),
                );
                const lastMsg = conv?.lastMessage;
                const isPinned = Boolean(conv?.isPinned);

                return (
                  <div
                    key={partner.id}
                    onClick={() => handleSelectPartner(partner.id)}
                    style={{
                      padding: "12px 14px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      cursor: "pointer",
                      borderBottom: "1px solid var(--color-border-subtle)",
                      backgroundColor: isSelected
                        ? "var(--color-primary-pale)"
                        : isPinned
                          ? "#F8FAFC"
                          : "transparent",
                      borderLeft: isSelected
                        ? "3px solid var(--color-primary)"
                        : isPinned
                          ? "3px solid var(--color-primary-light)"
                          : "3px solid transparent",
                      transition: "background-color 0.15s ease",
                    }}
                  >
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "50%",
                        backgroundColor: isSelected
                          ? "var(--color-primary)"
                          : "#E2E8F0",
                        color: isSelected ? "#FFFFFF" : "var(--color-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        fontSize: "14px",
                        flexShrink: 0,
                      }}
                    >
                      {partner.fullName.charAt(0)}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            minWidth: 0,
                          }}
                        >
                          <span
                            style={{
                              fontSize: "13px",
                              fontWeight: isSelected ? 800 : 700,
                              color: "var(--color-text-primary)",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {partner.fullName}
                          </span>
                          {isPinned && (
                            <Pin
                              size={11}
                              color="var(--color-primary)"
                              style={{ flexShrink: 0 }}
                            />
                          )}
                        </div>
                        <span
                          style={{
                            fontSize: "10px",
                            color: "var(--color-text-muted)",
                            flexShrink: 0,
                            marginLeft: "6px",
                          }}
                        >
                          {lastMsg ? lastMsg.sentAt.split(" ")[1] : ""}
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: "11px",
                          color: "var(--color-text-secondary)",
                          marginTop: "1px",
                        }}
                      >
                        {partner.studyProgram.split(" ")[0]} •{" "}
                        <span
                          style={{
                            color:
                              partner.availability === "Tersedia"
                                ? "var(--color-success)"
                                : "var(--color-warning)",
                            fontWeight: 600,
                          }}
                        >
                          {partner.availability}
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: "11.5px",
                          color: "var(--color-text-muted)",
                          marginTop: "2px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {lastMsg ? lastMsg.body : "Mulai percakapan baru..."}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* =================================================================== */}
        {/* RIGHT COLUMN: ACTIVE CHAT ROOM                                      */}
        {/* =================================================================== */}
        {activePartner ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              height: "100%",
              minHeight: 0,
              overflow: "hidden",
              backgroundColor: "#F8FAFC",
            }}
          >
            {/* Room Header - Fixed at Top */}
            <div
              style={{
                padding: "10px 18px",
                backgroundColor: "#FFFFFF",
                borderBottom: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: "var(--color-primary)",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: "14px",
                    flexShrink: 0,
                  }}
                >
                  {activePartner.fullName.charAt(0)}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 800,
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {activePartner.fullName}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    {activePartner.studyProgram} (IPK{" "}
                    {activePartner.gpa.toFixed(2)}) •{" "}
                    <span
                      style={{
                        color:
                          activePartner.availability === "Tersedia"
                            ? "var(--color-success)"
                            : "var(--color-warning)",
                        fontWeight: 600,
                      }}
                    >
                      {activePartner.availability}
                    </span>
                  </div>
                </div>
              </div>

              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                {activePartner && (
                  <>
                    <button
                      onClick={() => togglePinConversation(activePartner.id)}
                      className="btn-icon"
                      style={{
                        width: "32px",
                        height: "32px",
                        color: conversations.find((c) =>
                          c.participantIds.includes(activePartner.id),
                        )?.isPinned
                          ? "var(--color-primary)"
                          : "inherit",
                        backgroundColor: conversations.find((c) =>
                          c.participantIds.includes(activePartner.id),
                        )?.isPinned
                          ? "var(--color-primary-light)"
                          : "transparent",
                      }}
                      title={
                        conversations.find((c) =>
                          c.participantIds.includes(activePartner.id),
                        )?.isPinned
                          ? "Lepas Sematan Obrolan"
                          : "Sematkan Obrolan di Atas"
                      }
                    >
                      <Pin size={15} />
                    </button>

                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            `Hapus seluruh riwayat percakapan dengan ${activePartner.fullName}?`,
                          )
                        ) {
                          deleteConversation(activePartner.id);
                        }
                      }}
                      className="btn-icon"
                      style={{
                        width: "32px",
                        height: "32px",
                        color: "var(--color-error)",
                      }}
                      title="Hapus Percakapan"
                    >
                      <Trash2 size={15} />
                    </button>
                  </>
                )}

                <button
                  onClick={() => setSelectedCandidate(activePartner)}
                  className="btn btn-outline btn-sm"
                  style={{ padding: "5px 12px", fontSize: "12px" }}
                >
                  <User size={13} />
                  <span>Lihat Profil</span>
                </button>
              </div>
            </div>

            {/* Messages Flow Area - Scrollable */}
            <div
              style={{
                flex: 1,
                minHeight: 0,
                padding: "16px 20px",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {/* Simulation Banner */}
              <div
                style={{
                  alignSelf: "center",
                  backgroundColor: "rgba(219, 234, 254, 0.65)",
                  borderRadius: "999px",
                  padding: "4px 14px",
                  fontSize: "11px",
                  color: "var(--color-primary-dark)",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  marginBottom: "6px",
                }}
              >
                <Sparkles size={12} color="var(--color-primary)" />
                <span>
                  Simulasi Obrolan 1-on-1 • Pesan otomatis dibalas oleh simulasi
                  AI partner
                </span>
              </div>

              {currentChatMessages.length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    margin: "auto",
                    color: "var(--color-text-muted)",
                    fontSize: "13px",
                    lineHeight: 1.5,
                  }}
                >
                  Belum ada percakapan dengan{" "}
                  {activePartner.fullName.split(" ")[0]}.<br />
                  Gunakan pintasan balasan cepat di bawah untuk menyapa!
                </div>
              ) : (
                currentChatMessages.map((msg) => {
                  const isMine = msg.senderId === currentProfile.id;

                  return (
                    <div
                      key={msg.id}
                      style={{
                        alignSelf: isMine ? "flex-end" : "flex-start",
                        maxWidth: "75%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: isMine ? "flex-end" : "flex-start",
                      }}
                    >
                      <div
                        style={{
                          padding: "9px 15px",
                          borderRadius: isMine
                            ? "16px 16px 4px 16px"
                            : "16px 16px 16px 4px",
                          backgroundColor: isMine
                            ? "var(--color-primary)"
                            : "#FFFFFF",
                          color: isMine
                            ? "#FFFFFF"
                            : "var(--color-text-primary)",
                          fontSize: "13px",
                          lineHeight: 1.45,
                          boxShadow: isMine
                            ? "0 2px 8px rgba(37, 99, 235, 0.2)"
                            : "0 1px 4px rgba(15, 23, 42, 0.05)",
                          border: isMine
                            ? "none"
                            : "1px solid var(--color-border)",
                        }}
                      >
                        {msg.body}
                      </div>

                      <div
                        style={{
                          fontSize: "10px",
                          color: "var(--color-text-muted)",
                          marginTop: "3px",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <span>{msg.sentAt.split(" ")[1] || msg.sentAt}</span>
                        {isMine && (
                          <CheckCheck size={12} color="var(--color-primary)" />
                        )}
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Reply Chips - Docked above input */}
            <div
              style={{
                padding: "6px 16px",
                backgroundColor: "#FFFFFF",
                borderTop: "1px solid var(--color-border-subtle)",
                flexShrink: 0,
                display: "flex",
                gap: "6px",
                overflowX: "auto",
              }}
            >
              {quickReplies.map((text, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleQuickReply(text)}
                  style={{
                    padding: "4px 10px",
                    borderRadius: "999px",
                    border: "1px solid var(--color-primary-light)",
                    backgroundColor: "var(--color-primary-pale)",
                    color: "var(--color-primary-dark)",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    transition: "all 0.15s ease",
                  }}
                >
                  "{text}"
                </button>
              ))}
            </div>

            {/* Input Bar - Docked at Bottom of Card, NEVER Cut Off */}
            <form
              onSubmit={handleSend}
              style={{
                padding: "10px 16px",
                backgroundColor: "#FFFFFF",
                borderTop: "1px solid var(--color-border)",
                flexShrink: 0,
                display: "flex",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder={`Tulis pesan untuk ${activePartner.fullName.split(" ")[0]}...`}
                className="input-field"
                style={{
                  flex: 1,
                  padding: "9px 14px",
                  fontSize: "13px",
                  borderRadius: "10px",
                }}
              />

              <button
                type="submit"
                className="btn btn-primary btn-icon"
                style={{
                  width: "38px",
                  height: "38px",
                  flexShrink: 0,
                  borderRadius: "10px",
                }}
                title="Kirim Pesan"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              color: "var(--color-text-muted)",
              fontSize: "13px",
            }}
          >
            Pilih salah satu rekan mahasiswa di sebelah kiri untuk memulai
            obrolan.
          </div>
        )}
      </div>
    </div>
  );
};
