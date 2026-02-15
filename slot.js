let interval = null;

function randomDigit() {
  return Math.floor(Math.random() * 6);
}

function startSlot() {
  if (interval) return; // 이미 돌고 있으면 중복 실행 방지
  interval = setInterval(() => {
    document.querySelectorAll(".digit").forEach(digit => {
      digit.textContent = randomDigit();
    });
  }, 300); // 0.3초마다 숫자 변경
}

function stopSlot() {
  if (interval) {
    clearInterval(interval);
    interval = null;
    checkClear(); // 멈춘 시점에서만 CLEAR 조건 확인
  }
}

function checkClear() {
  const digits = Array.from(document.querySelectorAll(".digit")).map(d => d.textContent);
  if (digits[0] === digits[1] && digits[1] === digits[2]) {
    showClearMessage();
  }
}

function showClearMessage() {
  // 이미 메시지가 있으면 중복 생성 방지
  if (document.getElementById("clear-msg")) return;

  const msg = document.createElement("div");
  msg.id = "clear-msg";
  msg.textContent = "CLEAR!";
  msg.style.fontSize = "48px";
  msg.style.fontWeight = "800"; // Extra Bold
  msg.style.color = "#B84646"; // 빨간색 강조
  msg.style.marginTop = "20px";

  document.querySelector(".container").appendChild(msg);

  // 3초 뒤 메시지 제거
  setTimeout(() => {
    msg.remove();
  }, 3000);
}

// 버튼 클릭 이벤트
document.getElementById("go").addEventListener("click", startSlot);
document.getElementById("stop").addEventListener("click", stopSlot);

// 키보드 이벤트
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    startSlot(); // 엔터키 → GO
  }
  if (event.code === "Space") {
    event.preventDefault(); // 스페이스바 기본 스크롤 방지
    stopSlot(); // 스페이스바 → STOP
  }
});


function showClearMessage() {
  // 이미 메시지가 있으면 중복 생성 방지
  if (document.getElementById("clear-msg")) return;

  const msg = document.createElement("div");
  msg.id = "clear-msg";
  msg.textContent = "CLEAR!";
  msg.style.fontSize = "48px";
  msg.style.fontWeight = "800"; // Extra Bold
  msg.style.color = "#B84646"; // 빨간색 강조
  msg.style.marginTop = "20px";

  document.querySelector(".container").appendChild(msg);

  // 3초 뒤 메시지 제거
  setTimeout(() => {
    msg.remove();
  }, 3000);
}

// 버튼 클릭 이벤트
document.getElementById("go").addEventListener("click", startSlot);
document.getElementById("stop").addEventListener("click", stopSlot);

// 키보드 이벤트
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    startSlot(); // 엔터키 → GO
  }
  if (event.code === "Space") {
    event.preventDefault(); // 스페이스바 기본 스크롤 방지
    stopSlot(); // 스페이스바 → STOP
  }
});
