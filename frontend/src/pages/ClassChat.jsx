
import { useEffect, useRef, useState } from "react";
import {
  Send,
  MessageCircle,
  Users,
  Pencil,
  Check,
  X,
  UserRound,
  Trash2,
  Paperclip,
  FileText,
  MoreVertical,
  Download,
  Smile,
  Reply,
} from "lucide-react";
import "./ClassChat.css";

const MESSAGE_KEY = "classhub_chat_messages";
const HIDDEN_KEY = "classhub_hidden_messages";

const EMOJIS = [
  "😀", "😂", "🥰", "😍", "😊", "😎",
  "😭", "😅", "🤔", "🙌", "👏", "🎉",
  "❤️", "🔥", "👍", "👎", "💯", "✨",
  "🙏", "💜", "🤩", "🥳", "😴", "😇",
];

const REACTIONS = ["👍", "❤️", "😂", "🔥", "😍"];

function readStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function ClassChat() {
  const rollNumber =
    localStorage.getItem("classhub_roll_number") || "STUDENT";

  const studentName =
    localStorage.getItem("classhub_student_name") || "Student";

  const nicknameKey = `classhub_nickname_${rollNumber}`;

  const [nickname, setNickname] = useState(
    localStorage.getItem(nicknameKey) || studentName
  );

  const [nicknameInput, setNicknameInput] = useState(nickname);
  const [editingNickname, setEditingNickname] = useState(false);

  const [messages, setMessages] = useState(() =>
    readStorage(MESSAGE_KEY)
  );

  const [hiddenMessages, setHiddenMessages] = useState(() =>
    readStorage(HIDDEN_KEY)
  );

  const [message, setMessage] = useState("");
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editText, setEditText] = useState("");
  const [menuMessageId, setMenuMessageId] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [replyTo, setReplyTo] = useState(null);

  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(MESSAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(HIDDEN_KEY, JSON.stringify(hiddenMessages));
  }, [hiddenMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const saveNickname = () => {
    const updatedNickname = nicknameInput.trim();

    if (!updatedNickname) {
      alert("Please enter a nickname.");
      return;
    }

    setNickname(updatedNickname);
    localStorage.setItem(nicknameKey, updatedNickname);
    setEditingNickname(false);
  };

  const addMessage = (newMessage) => {
    setMessages((previous) => [...previous, newMessage]);
  };

  const sendMessage = (e) => {
    e.preventDefault();

    const text = message.trim();

    if (!text) return;

    addMessage({
      id: `${Date.now()}-${Math.random()}`,
      text,
      nickname,
      studentName,
      rollNumber,
      time: new Date().toISOString(),
      type: "text",
      reactions: {},
      replyTo: replyTo
        ? {
            id: replyTo.id,
            nickname: replyTo.nickname || replyTo.studentName,
            text:
              replyTo.text ||
              (replyTo.type === "image"
                ? "📷 Image"
                : replyTo.fileName || "📎 Attachment"),
          }
        : null,
    });

    setMessage("");
    setReplyTo(null);
    setShowEmojiPicker(false);
  };

  const addEmoji = (emoji) => {
    setMessage((previous) => previous + emoji);
  };

  const startReply = (item) => {
    setReplyTo(item);
    setMenuMessageId(null);
    setEditingMessageId(null);
    setMessage("");
  };

  const toggleReaction = (messageId, emoji) => {
    setMessages((previous) =>
      previous.map((item) => {
        if (item.id !== messageId) return item;

        const reactions = item.reactions || {};
        const users = reactions[emoji] || [];

        const alreadyReacted = users.includes(rollNumber);

        const updatedUsers = alreadyReacted
          ? users.filter((user) => user !== rollNumber)
          : [...users, rollNumber];

        const updatedReactions = { ...reactions };

        if (updatedUsers.length === 0) {
          delete updatedReactions[emoji];
        } else {
          updatedReactions[emoji] = updatedUsers;
        }

        return {
          ...item,
          reactions: updatedReactions,
        };
      })
    );
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Please choose a file smaller than 2 MB.");
      e.target.value = "";
      return;
    }

    const isImage = file.type.startsWith("image/");

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    if (!isImage && !allowedTypes.includes(file.type)) {
      alert("Please select an image or supported document.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      addMessage({
        id: `${Date.now()}-${Math.random()}`,
        text: "",
        nickname,
        studentName,
        rollNumber,
        time: new Date().toISOString(),
        type: isImage ? "image" : "file",
        fileName: file.name,
        fileType: file.type,
        fileData: reader.result,
        reactions: {},
        replyTo: replyTo
          ? {
              id: replyTo.id,
              nickname: replyTo.nickname || replyTo.studentName,
              text:
                replyTo.text ||
                (replyTo.type === "image"
                  ? "📷 Image"
                  : replyTo.fileName || "📎 Attachment"),
            }
          : null,
      });

      setReplyTo(null);
    };

    reader.onerror = () => {
      alert("Unable to read this file. Please try again.");
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const deleteForMe = (id) => {
    setHiddenMessages((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );

    setMenuMessageId(null);
  };

  const deleteForEveryone = (id) => {
    const confirmed = window.confirm(
      "Delete this message for everyone?"
    );

    if (!confirmed) return;

    setMessages((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setMenuMessageId(null);
  };

  const startEditing = (item) => {
    setEditingMessageId(item.id);
    setEditText(item.text);
    setMenuMessageId(null);
    setReplyTo(null);
  };

  const saveEditedMessage = (id) => {
    const updatedText = editText.trim();

    if (!updatedText) {
      alert("Message cannot be empty.");
      return;
    }

    setMessages((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, text: updatedText, edited: true }
          : item
      )
    );

    setEditingMessageId(null);
    setEditText("");
  };

  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getReplyPreview = (item) => {
    if (item.text) return item.text;
    if (item.type === "image") return "📷 Image";
    return item.fileName || "📎 Attachment";
  };

  const visibleMessages = messages.filter(
    (item) => !hiddenMessages.includes(item.id)
  );

  return (
    <div className="class-chat-page">
      <div className="chat-heading">
        <div>
          <span className="chat-eyebrow">COMMUNITY</span>
          <h1>Class Chat</h1>
          <p>Connect, share and communicate with your classmates.</p>
        </div>

        <div className="chat-member-count">
          <Users size={19} />
          <span>AI & DS · Section B</span>
        </div>
      </div>

      <div className="chat-layout">
        <section className="chat-main">
          <div className="chat-topbar">
            <div className="chat-group-icon">
              <MessageCircle size={23} />
            </div>

            <div className="chat-group-details">
              <h3>II B.Tech · II Semester</h3>
              <p>Class discussion</p>
            </div>

            <div className="chat-online-indicator">
              <span></span>
              Local demo
            </div>
          </div>

          <div className="chat-messages">
            {visibleMessages.length === 0 ? (
              <div className="chat-empty">
                <div className="chat-empty-icon">
                  <MessageCircle size={34} />
                </div>

                <h3>Welcome to Class Chat!</h3>

                <p>
                  No messages yet. Start the conversation with your
                  classmates.
                </p>
              </div>
            ) : (
              visibleMessages.map((item) => {
                const isMine = item.rollNumber === rollNumber;
                const reactions = item.reactions || {};

                return (
                  <div
                    className={`chat-message-row ${
                      isMine ? "my-message-row" : ""
                    }`}
                    key={item.id}
                  >
                    {!isMine && (
                      <div className="chat-avatar">
                        {(item.nickname || item.studentName || "S")
                          .charAt(0)
                          .toUpperCase()}
                      </div>
                    )}

                    <div
                      className={`chat-bubble ${
                        isMine ? "my-message" : "other-message"
                      }`}
                    >
                      <div className="chat-sender">
                        {item.nickname || item.studentName}
                      </div>

                      {/* ORIGINAL MESSAGE PREVIEW */}
                      {item.replyTo && (
                        <div
                          className={`chat-reply-preview ${
                            isMine ? "my-reply-preview" : ""
                          }`}
                        >
                          <strong>
                            <Reply size={13} />
                            {item.replyTo.nickname}
                          </strong>
                          <span>{item.replyTo.text}</span>
                        </div>
                      )}

                      {editingMessageId === item.id ? (
                        <div className="chat-edit-box">
                          <textarea
                            value={editText}
                            onChange={(e) =>
                              setEditText(e.target.value)
                            }
                            maxLength={1000}
                          />

                          <div className="chat-edit-actions">
                            <button
                              type="button"
                              onClick={() =>
                                saveEditedMessage(item.id)
                              }
                            >
                              <Check size={15} /> Save
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setEditingMessageId(null);
                                setEditText("");
                              }}
                            >
                              <X size={15} /> Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          {item.type === "image" && (
                            <a
                              href={item.fileData}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                                className="chat-image-attachment"
                                src={item.fileData}
                                alt={item.fileName || "Shared image"}
                              />
                            </a>
                          )}

                          {item.type === "file" && (
                            <a
                              className="chat-file-attachment"
                              href={item.fileData}
                              download={item.fileName}
                            >
                              <FileText size={22} />
                              <span>{item.fileName}</span>
                              <Download size={17} />
                            </a>
                          )}

                          {item.text && <p>{item.text}</p>}
                        </>
                      )}

                      {/* REACTIONS */}
                      {editingMessageId !== item.id && (
                        <div className="chat-reaction-section">
                          <div className="chat-reaction-bar">
                            {REACTIONS.map((emoji) => {
                              const users = reactions[emoji] || [];
                              const selected = users.includes(rollNumber);

                              return (
                                <button
                                  key={emoji}
                                  type="button"
                                  className={`chat-reaction-button ${
                                    selected ? "reaction-selected" : ""
                                  }`}
                                  onClick={() =>
                                    toggleReaction(item.id, emoji)
                                  }
                                  title={`React with ${emoji}`}
                                >
                                  <span>{emoji}</span>
                                  {users.length > 0 && (
                                    <span className="reaction-count">
                                      {users.length}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="chat-message-footer">
                        <span>{formatTime(item.time)}</span>

                        {item.edited && <span>Edited</span>}

                        {isMine && <Check size={14} />}
                      </div>

                      <div className="chat-message-actions">
                        <button
                          type="button"
                          title="Message options"
                          onClick={() =>
                            setMenuMessageId(
                              menuMessageId === item.id
                                ? null
                                : item.id
                            )
                          }
                        >
                          <MoreVertical size={17} />
                        </button>

                        {menuMessageId === item.id && (
                          <div className="chat-message-menu">
                            <button
                              type="button"
                              onClick={() => startReply(item)}
                            >
                              <Reply size={14} />
                              Reply
                            </button>

                            {isMine && item.type === "text" && (
                              <button
                                type="button"
                                onClick={() => startEditing(item)}
                              >
                                <Pencil size={14} />
                                Edit message
                              </button>
                            )}

                            {isMine && (
                              <button
                                type="button"
                                onClick={() =>
                                  deleteForEveryone(item.id)
                                }
                              >
                                <Trash2 size={14} />
                                Delete for everyone
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => deleteForMe(item.id)}
                            >
                              <Trash2 size={14} />
                              Delete for me
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* INPUT AREA */}
          <form className="chat-input-area" onSubmit={sendMessage}>
            <input
              type="file"
              ref={fileInputRef}
              hidden
              accept="image/*,.pdf,.doc,.docx,.txt,.ppt,.pptx,.xls,.xlsx"
              onChange={handleFile}
            />

            <button
              type="button"
              className="chat-attach-button"
              onClick={() => fileInputRef.current?.click()}
              title="Attach image or document"
            >
              <Paperclip size={20} />
            </button>

            <div className="chat-emoji-wrapper">
              <button
                type="button"
                className="chat-emoji-trigger"
                onClick={() =>
                  setShowEmojiPicker((previous) => !previous)
                }
                title="Choose emoji"
              >
                <Smile size={21} />
              </button>

              {showEmojiPicker && (
                <div className="chat-emoji-picker">
                  <div className="chat-emoji-picker-heading">
                    Choose an emoji

                    <button
                      type="button"
                      onClick={() => setShowEmojiPicker(false)}
                    >
                      <X size={15} />
                    </button>
                  </div>

                  <div className="chat-emoji-grid">
                    {EMOJIS.map((emoji, index) => (
                      <button
                        type="button"
                        key={`${emoji}-${index}`}
                        onClick={() => addEmoji(emoji)}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <input
              type="text"
              placeholder={
                replyTo
                  ? `Replying to ${replyTo.nickname || replyTo.studentName}...`
                  : "Type your message..."
              }
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={1000}
            />

            <button
              type="submit"
              className="chat-send-button"
              disabled={!message.trim()}
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </form>

          {/* REPLY BAR */}
          {replyTo && (
            <div className="chat-reply-bar">
              <div className="chat-reply-bar-content">
                <Reply size={18} />
                <div>
                  <strong>
                    Replying to {replyTo.nickname || replyTo.studentName}
                  </strong>
                  <p>{getReplyPreview(replyTo)}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setReplyTo(null)}
                title="Cancel reply"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </section>

        <aside className="chat-sidebar">
          <div className="chat-profile-card">
            <div className="chat-profile-avatar">
              <UserRound size={30} />
            </div>

            <span className="chat-profile-label">
              YOUR CHAT PROFILE
            </span>

            {editingNickname ? (
              <div className="nickname-edit">
                <input
                  value={nicknameInput}
                  onChange={(e) => setNicknameInput(e.target.value)}
                  maxLength={24}
                  placeholder="Enter nickname"
                />

                <div className="nickname-actions">
                  <button
                    onClick={saveNickname}
                    type="button"
                  >
                    <Check size={16} /> Save
                  </button>

                  <button
                    onClick={() => {
                      setNicknameInput(nickname);
                      setEditingNickname(false);
                    }}
                    type="button"
                    className="nickname-cancel"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3>{nickname}</h3>

                <button
                  className="edit-nickname-button"
                  type="button"
                  onClick={() => setEditingNickname(true)}
                >
                  <Pencil size={14} />
                  Change nickname
                </button>
              </>
            )}

            <div className="chat-profile-divider"></div>

            <div className="chat-profile-info">
              <span>Student name</span>
              <strong>{studentName}</strong>
            </div>

            <div className="chat-profile-info">
              <span>Roll number</span>
              <strong>{rollNumber}</strong>
            </div>

            <div className="nickname-note">
              Your nickname is displayed beside your chat messages.
              Your student account remains linked to your roll number.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default ClassChat;


