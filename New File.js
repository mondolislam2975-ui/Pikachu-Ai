const apiKey = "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";

// ইউজার নেম সেভ করা
function saveName(name) {
    localStorage.setItem('pikachu_user_name', name);
}

function getName() {
    return localStorage.getItem('pikachu_user_name') || "Friend";
}

// AI এর কাছে মেসেজ পাঠানো
async function processCommand(text) {
    const statusText = document.getElementById('statusText');
    statusText.innerText = "Pikachu is thinking...";
    const userName = getName();

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "model": "google/gemini-2.0-flash-lite-001",
                "messages": [
                    {
                        "role": "system", 
                        "content": `You are Pikachu, created by Shihab Mahmud. Speak in Bengali and English. The user name is ${userName}.`
                    },
                    {"role": "user", "content": text}
                ]
            })
        });

        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        
        addMessage(aiResponse, 'ai');
        speakText(aiResponse);
        statusText.innerText = "Online";

    } catch (error) {
        addMessage("ইন্টারনেট চেক করুন! ⚡", 'ai');
        statusText.innerText = "Error!";
    }
}

// স্পিচ এবং চ্যাট ফাংশন (এগুলো আপনার HTML থেকে কল হবে)
function speakText(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'bn-BD';
        utterance.pitch = 1.6;
        window.speechSynthesis.speak(utterance);
    }
}