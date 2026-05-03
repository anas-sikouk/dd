const chatContent = document.getElementById("chat-content");
const input = document.getElementById("user-input");

// ⚠️ حط API ديالك هنا (غير للتجربة)
const API_KEY = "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";

async function handleSend() {
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  const loading = addMessage("...", "bot", true);

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.3-70b-instruct:free",
        messages: [
          {
            role: "system",
            content: "You are a helpful assistant. Answer in Arabic or French."
          },
          {
            role: "user",
            content: message
          }
        ]
      })
    });

    const data = await response.json();

    loading.remove();

    const reply = data?.choices?.[0]?.message?.content || "No response";
    addMessage(reply, "bot");

  } catch (error) {
    loading.remove();
    addMessage("❌ خطأ في الاتصال بالـ API", "bot");
  }
}

function addMessage(text, type, isLoading = false) {
  const msg = document.createElement("div");
  msg.className = `msg ${type}-msg`;
  msg.innerHTML = text.replace(/\n/g, "<br>");

  chatContent.appendChild(msg);
  chatContent.scrollTop = chatContent.scrollHeight;

  return msg;
}

// Enter key
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleSend();
});
