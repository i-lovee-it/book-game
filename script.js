// =========================
// 화면 전환 기본
// =========================

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
  screens.forEach((screen) => {
    screen.classList.remove("active");
  });

  const nextScreen = document.getElementById(screenId);

  if (nextScreen) {
    nextScreen.classList.add("active");
    window.scrollTo(0, 0);
  }
}

// data-next 버튼 공통 처리
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-next]");

  if (!button) return;

  const nextId = button.dataset.next;

  if (nextId) {
    showScreen(nextId);
  }
});


// =========================
// SCREEN 02
// 콩이 인트로 대화
// =========================

const introDialogue = document.getElementById("intro-dialogue");
const introNextBtn = document.getElementById("intro-next-btn");

const introLines = [
  `안녕! 나는 책다람쥐 콩이야!
도서관에서 책 읽는 걸 정말 좋아해!`,

  `그런데 혹시 알고 있어?
도서관의 책들은 아무 데나 꽂혀 있는 게 아니야.`,

  `바로 이걸 봐!
책마다 자기 집을 찾아갈 수 있는
특별한 '주소'가 있거든!`,

  `이 숫자가 무슨 뜻인지 궁금하지?
그럼 책들이 사는 마을로 가보자!`
];

let introIndex = 0;

introNextBtn.addEventListener("click", () => {
  introIndex++;

  if (introIndex < introLines.length) {
    introDialogue.textContent = introLines[introIndex];
  } else {
    introIndex = 0;
    introDialogue.textContent = introLines[0];
    showScreen("screen-village");
  }
});


// =========================
// SCREEN 04
// 튜토리얼
// =========================

const tutorialChoices = document.querySelectorAll(".tutorial-choice");
const tutorialFeedback = document.getElementById("tutorial-feedback");

let tutorialSolved = false;

tutorialChoices.forEach((button) => {
  button.addEventListener("click", () => {
    if (tutorialSolved) return;

    const answer = button.dataset.answer;

    if (answer === "correct") {
      tutorialSolved = true;

      tutorialFeedback.textContent =
        "🎉 정답! 공룡에 대해 알아보는 책은 400 자연과학 동네에 있어!";

      button.classList.add("answer-correct");

      tutorialChoices.forEach((choice) => {
        choice.disabled = true;
      });

      setTimeout(() => {
        showScreen("screen-incident");
      }, 1400);
    } else {
      tutorialFeedback.textContent =
        "앗! 여기는 아닌 것 같아. 공룡이 어떤 주제인지 다시 생각해보자!";

      button.classList.add("answer-wrong");

      setTimeout(() => {
        button.classList.remove("answer-wrong");
      }, 500);
    }
  });
});


// =========================
// SCREEN 06
// MISSION 1
// 잘못 꽂힌 책 찾기
// =========================

const literatureBooks = document.querySelectorAll(".literature-book");
const wrongBook = document.querySelector(".wrong-book");

const mission1Feedback = document.getElementById("mission1-feedback");
const clue1 = document.getElementById("clue1");
const mission1Next = document.getElementById("mission1-next");

let mission1Solved = false;

literatureBooks.forEach((book) => {
  book.addEventListener("click", () => {
    if (mission1Solved) return;

    mission1Feedback.textContent =
      "음... 이 책은 이야기와 문학에 어울리는 책인 것 같아!";

    book.classList.add("answer-wrong");

    setTimeout(() => {
      book.classList.remove("answer-wrong");
    }, 500);
  });
});

wrongBook.addEventListener("click", () => {
  if (mission1Solved) return;

  mission1Solved = true;

  mission1Feedback.textContent =
    "✨ 찾았다! 《공룡의 비밀》은 400 자연과학에 있어야 해!";

  wrongBook.classList.add("answer-correct");

  setTimeout(() => {
    clue1.classList.remove("hidden");
    mission1Next.classList.remove("hidden");
  }, 700);
});


// =========================
// SCREEN 07
// MISSION 2
// 책들의 집 찾기
// =========================

const mission2Books = [
  {
    title: "우리 동네 탐험대",
    category: "300",
    categoryName: "사회과학",
    description: "우리 사회와 사람들",
    choices: [
      {
        number: "300",
        name: "사회과학",
        description: "우리 사회와 사람들"
      },
      {
        number: "400",
        name: "자연과학",
        description: "동물 · 식물 · 우주 · 과학"
      },
      {
        number: "800",
        name: "문학",
        description: "동화 · 소설 · 시"
      }
    ]
  },

  {
    title: "공룡의 비밀",
    category: "400",
    categoryName: "자연과학",
    description: "동물 · 식물 · 우주 · 과학",
    choices: [
      {
        number: "300",
        name: "사회과학",
        description: "우리 사회와 사람들"
      },
      {
        number: "400",
        name: "자연과학",
        description: "동물 · 식물 · 우주 · 과학"
      },
      {
        number: "600",
        name: "예술",
        description: "미술 · 음악 · 운동"
      }
    ]
  },

  {
    title: "로봇의 하루",
    category: "500",
    categoryName: "기술과학",
    description: "기술 · 건강 · 생활",
    choices: [
      {
        number: "400",
        name: "자연과학",
        description: "동물 · 식물 · 우주 · 과학"
      },
      {
        number: "500",
        name: "기술과학",
        description: "기술 · 건강 · 생활"
      },
      {
        number: "800",
        name: "문학",
        description: "동화 · 소설 · 시"
      }
    ]
  },

  {
    title: "알록달록 미술관",
    category: "600",
    categoryName: "예술",
    description: "미술 · 음악 · 운동",
    choices: [
      {
        number: "500",
        name: "기술과학",
        description: "기술 · 건강 · 생활"
      },
      {
        number: "600",
        name: "예술",
        description: "미술 · 음악 · 운동"
      },
      {
        number: "700",
        name: "언어",
        description: "우리말과 여러 나라 말"
      }
    ]
  },

  {
    title: "옛날로 시간여행",
    category: "900",
    categoryName: "역사",
    description: "역사 · 지리 · 여행",
    choices: [
      {
        number: "300",
        name: "사회과학",
        description: "우리 사회와 사람들"
      },
      {
        number: "800",
        name: "문학",
        description: "동화 · 소설 · 시"
      },
      {
        number: "900",
        name: "역사",
        description: "역사 · 지리 · 여행"
      }
    ]
  }
];

const mission2Book = document.getElementById("mission2-book");
const mission2Choices = document.getElementById("mission2-choices");
const mission2Progress = document.getElementById("mission2-progress");
const mission2Feedback = document.getElementById("mission2-feedback");
const clue2 = document.getElementById("clue2");
const mission2Next = document.getElementById("mission2-next");

let mission2Index = 0;
let mission2Locked = false;

function renderMission2() {
  const currentBook = mission2Books[mission2Index];

  mission2Progress.textContent =
    `${mission2Index + 1} / ${mission2Books.length}`;

  mission2Book.innerHTML = `
    <div class="mission-book-info">
      <div class="mission-book-icon">📕</div>
      <strong>《${currentBook.title}》</strong>
    </div>
  `;

  mission2Choices.innerHTML = "";

  currentBook.choices.forEach((choice) => {
    const button = document.createElement("button");

    button.innerHTML = `
      <strong>${choice.number} ${choice.name}</strong><br>
      <span>${choice.description}</span>
    `;

    button.dataset.number = choice.number;

    button.addEventListener("click", () => {
      handleMission2Answer(button, choice.number);
    });

    mission2Choices.appendChild(button);
  });

  mission2Feedback.textContent = "";
  mission2Locked = false;
}

function handleMission2Answer(button, selectedNumber) {
  if (mission2Locked) return;

  const currentBook = mission2Books[mission2Index];

  if (selectedNumber === currentBook.category) {
    mission2Locked = true;

    mission2Feedback.textContent =
      `✨ 정답! 《${currentBook.title}》은 ${currentBook.category} ${currentBook.categoryName} 동네야!`;

    button.classList.add("answer-correct");

    setTimeout(() => {
      mission2Index++;

      if (mission2Index < mission2Books.length) {
        renderMission2();
      } else {
        completeMission2();
      }
    }, 900);
  } else {
    mission2Feedback.textContent =
      "앗! 책 제목과 내용을 다시 한번 생각해보자!";

    button.classList.add("answer-wrong");

    setTimeout(() => {
      button.classList.remove("answer-wrong");
    }, 500);
  }
}

function completeMission2() {
  mission2Book.innerHTML = `
    <div>
      🎉
      <br>
      <strong>모든 책이 자기 동네로 돌아갔어요!</strong>
    </div>
  `;

  mission2Choices.innerHTML = "";

  mission2Progress.textContent =
    `${mission2Books.length} / ${mission2Books.length} ✓`;

  mission2Feedback.textContent =
    "그런데 마지막 책이 있던 자리에서 꼬깃한 쪽지가 발견됐어...";

  setTimeout(() => {
    clue2.classList.remove("hidden");
    mission2Next.classList.remove("hidden");
  }, 700);
}

// 처음 문제 준비
renderMission2();


// =========================
// SCREEN 08
// FINAL MISSION
// 숫자 순서대로 책 정리
// =========================

const finalBooksContainer = document.getElementById("final-books");
const finalSlotsContainer = document.getElementById("final-slots");
const finalCheckBtn = document.getElementById("final-check-btn");
const finalFeedback = document.getElementById("final-feedback");
const finalNext = document.getElementById("final-next");

let selectedBook = null;
let finalOrder = [];

function setupFinalMission() {
  const books = finalBooksContainer.querySelectorAll(".number-book");

  books.forEach((book) => {
    book.addEventListener("click", () => {
      if (book.classList.contains("placed")) return;

      books.forEach((item) => {
        item.classList.remove("selected");
      });

      selectedBook = book;
      selectedBook.classList.add("selected");
    });
  });

  const slots = finalSlotsContainer.querySelectorAll(".book-slot");

  slots.forEach((slot, slotIndex) => {
    slot.addEventListener("click", () => {
      if (!selectedBook) return;

      // 이미 책이 있는 슬롯이면 무시
      if (slot.dataset.number) return;

      const number = selectedBook.dataset.number;

      slot.dataset.number = number;

      slot.innerHTML = `
        <div class="slot-book">
          ${number}
        </div>
      `;

      selectedBook.classList.add("placed");
      selectedBook.classList.remove("selected");
      selectedBook.style.visibility = "hidden";

      finalOrder[slotIndex] = Number(number);

      selectedBook = null;
    });
  });
}

setupFinalMission();

finalCheckBtn.addEventListener("click", () => {
  if (finalOrder.filter(Boolean).length < 4) {
    finalFeedback.textContent =
      "책 4권을 모두 책장에 넣어줘!";
    return;
  }

  const correctOrder = [410, 420, 470, 480];

  const isCorrect = correctOrder.every(
    (number, index) => number === finalOrder[index]
  );

  if (isCorrect) {
    finalFeedback.textContent =
      "🎉 PERFECT! 마지막 책장까지 완벽하게 정리했어!";

    finalCheckBtn.disabled = true;

    finalNext.classList.remove("hidden");
  } else {
    finalFeedback.textContent =
      "앗! 숫자가 작은 책부터 차례대로 다시 정리해보자!";

    setTimeout(() => {
      resetFinalMission();
    }, 900);
  }
});

function resetFinalMission() {
  finalOrder = [];
  selectedBook = null;

  const books = finalBooksContainer.querySelectorAll(".number-book");

  books.forEach((book) => {
    book.classList.remove("selected");
    book.classList.remove("placed");
    book.style.visibility = "visible";
  });

  const slots = finalSlotsContainer.querySelectorAll(".book-slot");

  slots.forEach((slot) => {
    slot.innerHTML = "";
    delete slot.dataset.number;
  });
}


// =========================
// 다시 시작
// =========================

const restartBtn = document.getElementById("restart-btn");

restartBtn.addEventListener("click", () => {
  resetGame();
  showScreen("screen-title");
});

function resetGame() {

  // 인트로
  introIndex = 0;
  introDialogue.textContent = introLines[0];

  // 튜토리얼
  tutorialSolved = false;
  tutorialFeedback.textContent = "";

  tutorialChoices.forEach((button) => {
    button.disabled = false;
    button.classList.remove("answer-correct");
    button.classList.remove("answer-wrong");
  });

  // 미션 1
  mission1Solved = false;
  mission1Feedback.textContent = "";

  wrongBook.classList.remove("answer-correct");

  literatureBooks.forEach((book) => {
    book.classList.remove("answer-wrong");
  });

  clue1.classList.add("hidden");
  mission1Next.classList.add("hidden");

  // 미션 2
  mission2Index = 0;
  mission2Locked = false;

  clue2.classList.add("hidden");
  mission2Next.classList.add("hidden");

  renderMission2();

  // 파이널
  finalFeedback.textContent = "";
  finalCheckBtn.disabled = false;
  finalNext.classList.add("hidden");

  resetFinalMission();
}


// =========================
// 정답 / 오답 애니메이션
// CSS 보조
// =========================

const extraStyle = document.createElement("style");

extraStyle.textContent = `
  .answer-correct {
    background: #dff3c7 !important;
    border-color: #5f913f !important;
    color: #355926 !important;
    animation: correctPop 0.4s ease;
  }

  .answer-wrong {
    animation: wrongShake 0.35s ease;
  }

  @keyframes correctPop {
    0% {
      transform: scale(1);
    }

    50% {
      transform: scale(1.06);
    }

    100% {
      transform: scale(1);
    }
  }

  @keyframes wrongShake {
    0%,
    100% {
      transform: translateX(0);
    }

    25% {
      transform: translateX(-8px);
    }

    75% {
      transform: translateX(8px);
    }
  }

  .mission-book-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
  }

  .mission-book-icon {
    font-size: 5rem;
  }

  #mission2-choices button span {
    display: inline-block;
    margin-top: 4px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #75624f;
  }

  .slot-book {
    width: 100%;
    height: 100%;
    min-height: 130px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px 6px 2px 2px;
    background: #547e4c;
    color: white;
    font-size: 1.25rem;
    font-weight: 900;
    border: 3px solid #314d2d;
  }
`;

document.head.appendChild(extraStyle);

// ========================================
// 🗺️ 책들의 10개 마을
// ========================================

const villageSpots =
  document.querySelectorAll(".village-spot");

const villageKongi =
  document.getElementById("village-kongi");

const villageModal =
  document.getElementById("village-modal");

const villageModalIcon =
  document.getElementById("village-modal-icon");

const villageModalCode =
  document.getElementById("village-modal-code");

const villageModalTitle =
  document.getElementById("village-modal-title");

const villageModalDesc =
  document.getElementById("village-modal-desc");

const villageModalClose =
  document.getElementById("village-modal-close");

const villageCount =
  document.getElementById("village-count");

const villageComplete =
  document.getElementById("village-complete");


const villagePositions = {

  "000": {
    left: "26%",
    top: "7%"
  },

  "100": {
    left: "62%",
    top: "16%"
  },

  "200": {
    left: "28%",
    top: "25%"
  },

  "300": {
    left: "63%",
    top: "34%"
  },

  "400": {
    left: "25%",
    top: "43%"
  },

  "500": {
    left: "64%",
    top: "52%"
  },

  "600": {
    left: "28%",
    top: "61%"
  },

  "700": {
    left: "63%",
    top: "70%"
  },

  "800": {
    left: "26%",
    top: "79%"
  },

  "900": {
    left: "63%",
    top: "88%"
  }
};


const villageIcons = {
  "000": "💡",
  "100": "💭",
  "200": "🕊️",
  "300": "🏘️",
  "400": "🔬",
  "500": "🤖",
  "600": "🎨",
  "700": "💬",
  "800": "📖",
  "900": "🌏"
};


const visitedVillages = new Set();

let pendingVillage = null;


villageSpots.forEach((spot) => {

  spot.addEventListener("click", () => {

    const code = spot.dataset.code;

    const position =
      villagePositions[code];

    pendingVillage = spot;


    // 콩이 이동
    villageKongi.style.left =
      position.left;

    villageKongi.style.top =
      position.top;


    // 이동 끝난 다음 팝업
    setTimeout(() => {

      villageModalIcon.textContent =
        villageIcons[code];

      villageModalCode.textContent =
        code;

      villageModalTitle.textContent =
        spot.dataset.title;

      villageModalDesc.textContent =
        spot.dataset.desc;

      villageModal.classList.remove("hidden");

    }, 850);

  });

});


villageModalClose.addEventListener(
  "click",
  () => {

    villageModal.classList.add("hidden");

    if (!pendingVillage) return;

    const code =
      pendingVillage.dataset.code;


    // 처음 방문한 마을만 카운트
    if (!visitedVillages.has(code)) {

      visitedVillages.add(code);

      pendingVillage.classList.add(
        "visited"
      );

      villageCount.textContent =
        visitedVillages.size;

    }


    // 10개 모두 방문
    if (visitedVillages.size === 10) {

      villageComplete.classList.remove(
        "hidden"
      );

    }

    pendingVillage = null;

  }
);

