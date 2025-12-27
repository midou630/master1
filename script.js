function updateCountdowns() {
  const exams = document.querySelectorAll(".exam");

  exams.forEach(exam => {
    const examDate = new Date(exam.dataset.date);
    const now = new Date();
    const diff = examDate - now;
    const countdownCell = exam.querySelector(".countdown");

    if (diff <= 0) {
      countdownCell.textContent = "انتهى الامتحان ❌";
      exam.style.backgroundColor = "#ffe5e5";
      exam.style.color = "red";
    } else {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      countdownCell.textContent =
        `${days} يوم ${hours} ساعة ${minutes} دقيقة ${seconds} ثانية`;
    }
  });
}

setInterval(updateCountdowns, 1000);
updateCountdowns();
