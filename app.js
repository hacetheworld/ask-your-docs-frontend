const BACKEND_URL = "https://ask-your-docs-backend.onrender.com";
// change to deployed backend URL later

async function uploadDoc() {
  const fileInput = document.getElementById("fileInput");
  const status = document.getElementById("uploadStatus");

  if (!fileInput.files.length) {
    status.textContent = "Please select a file.";
    return;
  }

  const formData = new FormData();
  formData.append("file", fileInput.files[0]);

  status.textContent = "Uploading...";

  try {
    const res = await fetch(`${BACKEND_URL}/upload`, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    status.textContent = "Upload successful ✅";
  } catch (err) {
    status.textContent = "Upload failed ❌";
  }
}

async function askQuestion() {
  const question = document.getElementById("questionInput").value;
  const answerBox = document.getElementById("answerBox");
  const answerText = document.getElementById("answerText");

  if (!question.trim()) return;

  answerBox.style.display = "block";
  answerText.textContent = "Thinking...";

  try {
    const res = await fetch(`${BACKEND_URL}/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });

    const data = await res.json();
    // debugger;
    answerText.textContent = data.answer;
  } catch (err) {
    answerText.textContent = "Something went wrong.";
  }
}
