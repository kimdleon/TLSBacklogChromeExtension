// Constants
// const API_KEY =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InNhaXRvLmtvZGFpQHRyYW5zLWNvc21vcy5jby5qcCIsImlhdCI6MTc0MzA0MTg2M30.GyKlA8axd9O0_LgFnFx-VQNw55zXMphtanhdXNx1HK0";
// const API_URL = "http://localhost:4440/api/trpc";
const API_URL = "https://app.translingosmart.com/api/trpc";

const API_KEY = localStorage.getItem("tls_token");

const messageDivStyles = `
padding: 8px;
border-radius: 5px;
margin-top: 5px;
font-style: italic;
color: #333;
`;

// TRANSLATOR
async function translateText(html) {
  try {
    const API_KEY = localStorage.getItem("tls_token");
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;

    const textNodes = [];
    const walker = document.createTreeWalker(
      tempDiv,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );

    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeValue.trim()) {
        textNodes.push(node.nodeValue.trim());
      }
    }

    if (textNodes.length === 0) return html;
    const response = await fetch(`${API_URL}/api.translateCE`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        json: {
          message: textNodes.join("\n"),
          prompt:
            "Translate between English and Japanese accurately while keeping tone, politeness, and formatting. No extra symbols or quotation marks.",
        },
      }),
    });

    if (!response.ok) {
      console.error("Translation API failed:", response.status);
      alert("Translation service is currently unavailable.");
      return null;
    }

    const data = await response.json();

    const translatedText = data.result?.data?.json || "";
    const translatedTextArray = translatedText.split("\n");

    let index = 0;
    walker.currentNode = tempDiv;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeValue.trim() && index < translatedTextArray.length) {
        node.nodeValue = translatedTextArray[index++];
      }
    }
    tempDiv.querySelectorAll("table").forEach((table) => {
      table.style.borderCollapse = "collapse";
    });

    tempDiv.querySelectorAll("th").forEach((th) => {
      th.style.backgroundColor = "#daede8";
      th.style.border = "1px solid #bdbdbd";
      th.style.padding = "5px";
    });

    tempDiv.querySelectorAll("td").forEach((td) => {
      td.style.border = "1px solid #bdbdbd";
      td.style.padding = "5px";
    });

    return tempDiv.outerHTML;
  } catch (error) {
    console.error("Translation failed:", error);
    return html;
  }
}

// TRANSLATE ICON W TLS IMAGE
// function createTranslateIcon(className, clickHandler, styles = {}) {
//   const translateIcon = document.createElement("div");
//   translateIcon.className = className;
//   Object.assign(translateIcon.style, {
//     width: styles.width || "32px",
//     height: styles.height || "32px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     cursor: "pointer",
//     borderRadius: "50%",
//     border: "1px solid #ccc",
//     backgroundColor: "#f9f9f9",
//     position: "absolute",
//     right: styles.right || "184px",
//     top: styles.top || "53%",
//     transform: "translateY(-50%)",
//     transition: "opacity 0.3s ease",
//   });

//   const iconImg = document.createElement("img");
//   iconImg.src = chrome.runtime.getURL("/favicon.png");
//   iconImg.alt = "Translate";
//   Object.assign(iconImg.style, {
//     width: "20px",
//     height: "18px",
//   });

//   translateIcon.appendChild(iconImg);

//   translateIcon.addEventListener("click", async () => {
//     translateIcon.style.opacity = "0.3";
//     await clickHandler();
//     translateIcon.style.opacity = "1";
//   });

//   return translateIcon;
// }
function createTranslateIcon(className, clickHandler, styles = {}) {
  const translateIcon = document.createElement("div");
  translateIcon.className = className;
  Object.assign(translateIcon.style, {
    width: styles.width || "32px",
    height: styles.height || "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    borderRadius: "50%",
    border: "1px solid #ccc",
    backgroundColor: "#f9f9f9",
    position: "absolute",
    right: styles.right || "184px",
    top: styles.top || "53%",
    transform: "translateY(-50%)",
    transition: "opacity 0.3s ease",
  });

  const iconImg = document.createElement("img");
  iconImg.src = chrome.runtime.getURL("/favicon.png");
  iconImg.alt = "Translate";
  Object.assign(iconImg.style, {
    width: "20px",
    height: "18px",
  });

  translateIcon.appendChild(iconImg);
  translateIcon.addEventListener("click", async () => {
    const token = localStorage.getItem("tls_token");
    if (!token) {
      showLoginModal();
      return;
    }

    translateIcon.style.opacity = "0.3";
    await clickHandler();
    translateIcon.style.opacity = "1";
  });

  return translateIcon;
}

function showLoginModal() {
  const overlay = document.createElement("div");
  Object.assign(overlay.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "9999",
  });

  const modal = document.createElement("div");
  Object.assign(modal.style, {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  });

  const emailInput = document.createElement("input");
  emailInput.placeholder = "Email";
  emailInput.type = "email";
  emailInput.style.padding = "8px";

  const passwordInput = document.createElement("input");
  passwordInput.placeholder = "Password";
  passwordInput.type = "password";
  passwordInput.style.padding = "8px";

  const loginBtn = document.createElement("button");
  loginBtn.textContent = "Login";
  loginBtn.style.cssText = `
    padding: 8px;
    background-color: #10B981;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  `;

  const errorDiv = document.createElement("div");
  errorDiv.style.color = "red";
  errorDiv.style.fontSize = "12px";

  modal.appendChild(emailInput);
  modal.appendChild(passwordInput);
  modal.appendChild(errorDiv);
  modal.appendChild(loginBtn);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  loginBtn.onclick = async () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    if (!email || !password) {
      errorDiv.textContent = "Email and password are required.";
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api.login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          json: {
            email,
            password,
          },
        }),
      });

      if (!res.ok) throw new Error("Login failed");

      const resData = await res.json();

      const token = resData.result?.data?.json?.token;
      const userId = resData.result?.data?.json?.userId;
      const slug = resData.result?.data?.json?.slug;
      const disableSurvey = resData.result?.data?.json?.disableSurvey;

      if (token && userId) {
        localStorage.setItem("tls_token", token);
        localStorage.setItem("tls_userId", userId);
        localStorage.setItem("tls_email", email);
        localStorage.setItem("tls_slug", slug);
        localStorage.setItem("tls_disableSurvey", disableSurvey);

        document.body.removeChild(overlay);
        showSuccessModal(
          "Login successful. You can now click the icon to translate."
        );
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err) {
      errorDiv.textContent = "Invalid credentials or server error.";
    }
  };
}
function showSuccessModal(message) {
  const successOverlay = document.createElement("div");
  Object.assign(successOverlay.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "9999",
  });

  const successModal = document.createElement("div");
  Object.assign(successModal.style, {
    backgroundColor: "#fff",
    padding: "32px 40px",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    fontSize: "14px",
    minWidth: "240px",
    textAlign: "center",
  });

  successModal.textContent = message;
  successOverlay.appendChild(successModal);
  document.body.appendChild(successOverlay);

  setTimeout(() => {
    document.body.removeChild(successOverlay);
  }, 2500);
}

// LOCAL STORAGE
function saveTranslation(originalText, translatedText) {
  const translations = JSON.parse(localStorage.getItem("translations")) || {};
  translations[originalText] = translatedText;
  localStorage.setItem("translations", JSON.stringify(translations));
}

function getTranslation(originalText) {
  return JSON.parse(localStorage.getItem("translations"))?.[originalText];
}

// DISPLAY TRANSLATED MESSAGE WITH FEEDBACK
function displayTranslatedMessage(contentDiv, translatedHtml) {
  let translatedDiv = contentDiv.nextElementSibling;
  if (
    !translatedDiv ||
    !translatedDiv.classList.contains("translated-message")
  ) {
    translatedDiv = document.createElement("div");
    translatedDiv.className = "translated-message";
    translatedDiv.style.cssText = `
      padding: 8px;
      border-radius: 5px;
      margin-top: 5px;
      font-style: italic;
      color: #333;
    `;
    contentDiv.after(translatedDiv);
  }
  translatedDiv.innerHTML = translatedHtml;

  if (!translatedDiv.dataset.feedbackGiven) {
    const feedbackButtons = createFeedbackButtons(translatedDiv);
    translatedDiv.appendChild(feedbackButtons);
  }
}

async function handleTranslation(translateIcon, contentDiv, originalHtml) {
  if (!originalHtml) return;

  translateIcon.style.opacity = "0.5";
  const translatedHtml = await translateText(originalHtml);

  if (!translatedHtml) {
    translateIcon.style.opacity = "1";
    return;
  }
  saveTranslation(originalHtml, translatedHtml);
  translateIcon.style.opacity = "1";
  displayTranslatedMessage(contentDiv, translatedHtml);
}

// FOR SURVEY
function createFeedbackModal(
  translatedDiv,
  originalHtml,
  translatedHtml,
  onSubmit
) {
  const modalOverlay = document.createElement("div");
  Object.assign(modalOverlay.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "9999",
  });

  // Modal
  const modal = document.createElement("div");
  Object.assign(modal.style, {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    maxWidth: "400px",
    width: "100%",
    fontSize: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  });

  // Title
  const title = document.createElement("h3");
  title.textContent = "Tell us what went wrong";
  title.style.cssText = `font-size: 18px; font-weight: bold; text-align: center; margin-bottom: 10px; color: #333;`;

  const rawMessageDiv = document.createElement("div");
  rawMessageDiv.innerHTML = `Original: ${originalHtml}`;
  rawMessageDiv.style.cssText = `font-size: 12px;`;
  modal.appendChild(rawMessageDiv);

  const translatedMessageDiv = document.createElement("div");
  translatedMessageDiv.innerHTML = `Translated: ${translatedHtml}`;
  translatedMessageDiv.style.cssText = `font-size: 12px;`;
  modal.appendChild(translatedMessageDiv);
  const separator = document.createElement("hr");
  separator.style.cssText =
    "margin: 4px 0; border: 0; border-top: 1px solid #ccc;";
  modal.appendChild(separator);

  // Checkbox options
  const options = [
    { label: "Grammar Issue", value: "grammar" },
    { label: "Incorrect Meaning", value: "meaning" },
    { label: "Poor Word Choice", value: "wordChoice" },
    { label: "Tone Issue", value: "tone" },
  ];

  options.forEach((option) => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = option.value;
    checkbox.style.marginRight = "4px";

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(option.label));
    modal.appendChild(label);
  });

  // Textarea for detailed feedback
  const textarea = document.createElement("textarea");
  textarea.placeholder = "Describe the issue...";
  Object.assign(textarea.style, {
    width: "100%",
    height: "80px",
    fontSize: "14px",
    padding: "8px",
    marginBottom: "10px",
  });

  modal.appendChild(textarea);

  // Buttons
  const buttonContainer = document.createElement("div");
  buttonContainer.style.cssText = `text-align: left; display: flex; justify-content: space-between`;

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Submit Feedback";
  submitBtn.style.cssText = `
    padding: 8px 16px;
    background-color: #10B981;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  `;

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.style.cssText = `
    padding: 8px 16px;
    background-color: #eee;
    color: black;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  `;

  buttonContainer.appendChild(cancelBtn);
  buttonContainer.appendChild(submitBtn);
  modal.appendChild(buttonContainer);

  modal.insertBefore(title, modal.firstChild);
  modalOverlay.appendChild(modal);
  document.body.appendChild(modalOverlay);

  // Cancel btn closes modal
  cancelBtn.onclick = () => document.body.removeChild(modalOverlay);

  // Submit btn collects feedback and submits
  submitBtn.onclick = async () => {
    const checkboxes = modal.querySelectorAll('input[type="checkbox"]:checked');
    const issues = Array.from(checkboxes).map((cb) => cb.value);
    const details = textarea.value.trim();

    if (!issues.length && !details) {
      alert("Please select at least one issue or describe the problem.");
      return;
    }

    await onSubmit({ issues, details });

    translatedDiv.dataset.feedbackGiven = "true";
    modalOverlay.remove();
  };
}

function createThankYouModal() {
  const modalOverlay = document.createElement("div");
  Object.assign(modalOverlay.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "9999",
  });

  // Modal
  const modal = document.createElement("div");
  Object.assign(modal.style, {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    maxWidth: "400px",
    width: "100%",
    fontSize: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    position: "relative",
    boxSizing: "border-box",
  });

  // Close button
  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✖";
  closeBtn.style.cssText = `
  position: absolute;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #333;
  padding: 0;
  line-height: 1;
`;

  // Title
  const title = document.createElement("h4");
  title.innerHTML = `
  <div style="text-align: center;">
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" style="margin-bottom: 8px;">
      <circle cx="12" cy="12" r="10" stroke="#10B981" stroke-width="2.5" />
      <path d="M8.5 12.5l2.5 2.5 4.5-4.5" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <div style="font-size: 18px; font-weight: 400; color: #10B981; margin-bottom: 2px;">
      Thank you for your feedback!
    </div>
  </div>
`;

  // Response message
  const responseText = document.createElement("span");
  responseText.textContent = "Your response helps us improve our translation.";
  responseText.style.cssText = `
  font-size: 14px;
  font-weight: 200;
  text-align: center;
  color: #10B981;
`;

  // Green background container
  const responseContainer = document.createElement("div");
  responseContainer.style.cssText = `
  background-color: #d4f8e1;
  padding: 26px 20px;
  border-radius: 8px;
  margin-top: 20px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

  // responseContainer.appendChild(icon);
  responseContainer.appendChild(title);
  responseContainer.appendChild(responseText);

  modal.appendChild(closeBtn);
  modal.appendChild(responseContainer);
  modalOverlay.appendChild(modal);
  document.body.appendChild(modalOverlay);

  // Close modal
  closeBtn.onclick = () => document.body.removeChild(modalOverlay);
}

function createFeedbackButtons(translatedDiv) {
  const feedbackContainer = document.createElement("div");
  feedbackContainer.style.cssText = `
    display: flex;
    flex-direction: column;
    margin-top: 10px;
  `;

  const feedbackText = document.createElement("div");
  feedbackText.textContent = "Was this helpful?";
  feedbackText.style.cssText = `
    font-size: 12px;
    margin-bottom: 5px;
    color: #333;
  `;

  const feedbackDiv = document.createElement("div");
  feedbackDiv.style.cssText = `
    display: flex;
    gap: 10px;
  `;

  function createButton(text, isPositive) {
    const button = document.createElement("button");
    button.innerHTML = text;
    button.style.cssText = `
      background-color: white;
      color: black;
      border-radius: 4px;
      padding: 4px 10px;
      border: 1px solid #ccc;
      cursor: pointer;
      transition: background-color 0.2s ease, transform 0.1s ease;
      font-size: 12px;
    `;

    button.onmouseover = () => {
      button.style.backgroundColor = "#f0f0f0";
    };

    button.onmouseout = () => {
      button.style.backgroundColor = "white";
    };

    const originalText = translatedDiv.previousElementSibling.innerHTML;
    const translatedText = getTranslation(originalText);
    const disableSurvey = localStorage.getItem("tls_disableSurvey");

    button.onmousedown = async () => {
      if (isPositive) {
        // Thumbs up

        button.style.backgroundColor = "white";
        button.style.color = "white";
        button.style.transform = "scale(0.95)";
        await sendSurveyFeedback({
          isLike: true,
          raw: originalText,
          trans: translatedText,
          comments: "Liked this translation",
        });
        translatedDiv.dataset.feedbackGiven = "true";
        feedbackContainer.style.display = "none";
      } else {
        // Thumbs down

        if (disableSurvey === "false") {
          createFeedbackModal(
            translatedDiv,
            originalText,
            translatedText,
            async (feedbackText) => {
              await sendSurveyFeedback({
                isLike: false,
                comments: feedbackText.details,
                issues: feedbackText.issues,
                raw: originalText,
                trans: translatedText,
              });
              translatedDiv.dataset.feedbackGiven = "true";
              feedbackContainer.style.display = "none";
            }
          );
        } else {
          await sendSurveyFeedback({
            isLike: false,
            raw: originalText,
            trans: translatedText,
            comments: "Disliked this translation",
          });
        }
      }
    };

    return button;
  }

  const thumbsUp = createButton(
    `<div style="display: inline-flex; align-items: center;">
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" style="margin-right: 8px;">
        <path 
          d="M1 21h4V9H1v12zM23 10c0-1.1-.9-2-2-2h-6.31
             l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1
             7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9
             c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1z"
          fill="white" stroke="black" stroke-width="2"/>
      </svg>
      <span style="font-size: 12px; font-family: Arial, sans-serif; font-weight: bold;">Yes</span>
    </div>`,
    true
  );
  const thumbsDown = createButton(
    `    <div style="display: inline-flex; align-items: center;">
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" style="margin-right: 8px;">
        <path 
          d="M15 3H6c-.83 0-1.54.5-1.84 1.22L1.14 11.27c-.09.23-.14.47-.14.73v1c0 1.1.9 2 2 2h6.31
             l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.37-.36.59-.86.59-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z"
          fill="white" stroke="black" stroke-width="2"/>
      </svg>
      <span style="font-size: 12px; font-family: Arial, sans-serif; font-weight: bold;">No</span>
    </div>`,
    false
  );

  feedbackDiv.appendChild(thumbsUp);
  feedbackDiv.appendChild(thumbsDown);

  feedbackContainer.appendChild(feedbackText);
  feedbackContainer.appendChild(feedbackDiv);

  return feedbackContainer;
}

async function sendSurveyFeedback({ isLike, comments, issues, raw, trans }) {
  const API_KEY = localStorage.getItem("tls_token");
  const userId = Number(localStorage.getItem("tls_userId"));
  const slug = localStorage.getItem("tls_slug");
  const response = await fetch(`${API_URL}/api.updateSurvey`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      json: {
        slug,
        userId,
        like: isLike === true ? true : undefined,
        dislike: isLike !== true ? true : undefined,
        comments,
        issues,
        raw,
        trans,
      },
    }),
  });
  createThankYouModal();

  if (!response.ok) {
    console.error("Error submitting feedback");
  }
}

// INJECT TRANSLATE ICONS
function injectTranslateIcons() {
  document.querySelectorAll(".comment-item").forEach((commentItem) => {
    const header = commentItem.querySelector(".comment-item__header");
    const contentDiv = commentItem.querySelector(".loom.comment-content");
    if (!header || !contentDiv || header.querySelector(".translate-icon"))
      return;

    const originalHTML = contentDiv.innerHTML.trim();

    const originalText = contentDiv.textContent.trim();
    let translatedText = getTranslation(originalText);

    if (translatedText) displayTranslatedMessage(contentDiv, translatedText);

    const translateIcon = createTranslateIcon("translate-icon", async () => {
      await handleTranslation(translateIcon, contentDiv, originalHTML);
    });

    header.append(translateIcon);
  });
}

// TRANSLATE ICON IN TEXTBOX
function injectTranslateIconInTextbox() {
  const toolbar = document.querySelector(
    ".comment-editor__tools-left .button-list"
  );
  const textArea = document.querySelector(".comment-editor__textarea");
  if (!toolbar || !textArea || toolbar.querySelector(".translate-textbox-icon"))
    return;

  const translateIcon = createTranslateIcon(
    "translate-textbox-icon",
    async () => {
      const originalText = textArea.innerText.trim();
      if (!originalText) return;
      const originalContent = textArea.innerHTML.trim();

      translateIcon.style.opacity = "0.5";
      const formattedText = originalContent.replace(/\n/g, " <br> ");

      let translatedText = await translateText(formattedText);
      translateIcon.style.opacity = "1";
      translatedText = translatedText.replace(/\n/g, "<br>").trim();

      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = translatedText;
      const cleanTranslatedText = tempDiv.innerText.trim();
      saveTranslation(cleanTranslatedText, originalText);

      textArea.innerHTML = translatedText;
    },
    { width: 22, height: 22, right: "-20px", top: "45%" }
  );

  toolbar.appendChild(translateIcon);
}

function injectTranslateIconInTicket() {
  document.querySelectorAll(".ticket__article").forEach((ticketArticle) => {
    const header = ticketArticle.querySelector(".ticket__article-actions");
    const contentDiv = ticketArticle.querySelector(".ticket__description");

    if (!header || !contentDiv || header.querySelector(".translate-icon"))
      return;

    const originalHTML = contentDiv.innerHTML.trim();
    const originalText = contentDiv.textContent.trim();
    let translatedText = getTranslation(originalText);

    if (translatedText) {
      translatedText = translatedText.replace(/\n/g, "<br>");
      displayTranslatedMessage(contentDiv, translatedText);
    }

    const translateIcon = createTranslateIcon(
      "translate-icon",
      async () => {
        await handleTranslation(translateIcon, contentDiv, originalHTML);
      },
      { right: "150px", top: "50%" }
    );

    if (translateIcon) {
      header.append(translateIcon);
    }
  });
}

// INITIALIZE TRANSLATION FEATURES
injectTranslateIcons();
injectTranslateIconInTicket();
injectTranslateIconInTextbox();

const observer = new MutationObserver(() => {
  injectTranslateIcons();
  injectTranslateIconInTicket();
  injectTranslateIconInTextbox();
});
observer.observe(document.body, { childList: true, subtree: true });
