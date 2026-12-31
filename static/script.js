// 서버에서 목록을 받아 화면에 그리는 함수
async function render() {                                // async: 안에서 await를 쓰겠다는 표시
  const response = await fetch("/api/expenses");         // 서버에 목록 요청(GET)하고 응답 기다리기
  const expenses = await response.json();                // 응답의 JSON을 목록으로 바꾸기

  const list = document.getElementById("list");          // 화면에서 목록 자리 찾기
  list.innerHTML = "";                                   // 전에 그린 목록 비우기
  let total = 0;                                         // 합계는 0부터 시작

  for (const item of expenses) {                         // 지출을 하나씩 꺼내 반복
    const li = document.createElement("li");             // 목록 한 줄 만들기
    li.textContent = `${item.name}: ${item.amount.toLocaleString()}원`;  // "점심: 9,000원" 넣기
    list.appendChild(li);                                // 화면 목록에 붙이기
    total += item.amount;                                // 합계에 더하기
  }

  document.getElementById("total").textContent = total.toLocaleString();  // 합계 표시
}

// 추가 버튼을 눌렀을 때
document.getElementById("add").addEventListener("click", async () => {
  const name = document.getElementById("name");          // 항목 입력칸
  const amount = document.getElementById("amount");      // 금액 입력칸
  if (!name.value || !amount.value) return;              // 하나라도 비었으면 끝내기

  await fetch("/api/expenses", {                         // 서버에 요청하고 끝날 때까지 기다리기
    method: "POST",                                      // 요청 종류: 추가
    headers: { "Content-Type": "application/json" },     // JSON을 보낸다는 표시
    body: JSON.stringify({                               // 보낼 내용을 JSON 글자로 바꾸기
      name: name.value,
      amount: Number(amount.value)                       // 글자를 숫자로 바꾸기
    })
  });

  name.value = "";                                       // 입력칸 비우기
  amount.value = "";
  render();                                              // 새 목록을 받아 다시 그리기
});

// 전체 삭제 버튼을 눌렀을 때
document.getElementById("clear").addEventListener("click", async () => {
  await fetch("/api/expenses", { method: "DELETE" });    // 모두 지워 달라고 요청
  render();                                              // 빈 목록으로 다시 그리기
});

render();                                                // 페이지를 열자마자 한 번 그리기