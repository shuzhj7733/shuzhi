const askForm = document.getElementById("ask-form");

if (askForm) {
  askForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const feedback = document.getElementById("form-feedback");
    const button = askForm.querySelector('button[type="submit"]');

    button.disabled = true;
    button.textContent = "SENDING... ♡";
    feedback.textContent = "正在发送，请稍等……";

    try {
      const response = await fetch(askForm.action, {
        method: "POST",
        body: new FormData(askForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        feedback.textContent = "谢谢你的来信！我已经收到啦 ♡";
        askForm.reset();
      } else {
        feedback.textContent = "发送失败，请稍后再试哦。";
      }
    } catch (error) {
      feedback.textContent = "网络似乎出了点问题，请稍后重试。";
    } finally {
      button.disabled = false;
      button.textContent = "SEND A LITTLE LETTER ♡";
    }
  });
}
