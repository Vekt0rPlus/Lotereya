// приклад функції конструктор
// function CreateUsers(name, age, sex) {
//     this.name = name;
//     this.age = age;
//     this.sex = sex;
// }

// const user1 = new CreateUsers("Bob", 11, "men");
// const user2 = new CreateUsers("Liza", 18, "wumen");

// console.log(user1);
// console.log(user2);

function LotteryCard(index, isWinning) {
    this.index = index;
    this.isWinning = isWinning;
    this.handleTry = function (attempt, square, squareContainer) {
        if (this.isWinning) {
            alert("Вітаю, ви ПЕРЕМОЖЕЦЬ!");
            square.classList.add("square-correct");
        } else {
            if (attempt === 3) {
                alert("Ви програли =(");
                squareContainer.innerHTML = null;
                return;
            }
            alert("Спробуйте ще");
            square.classList.add("square-wrong");
        }
    };
}

function createCards() {
    const cards = [
        new LotteryCard(1, true),
        new LotteryCard(2, false),
        new LotteryCard(3, false),
        new LotteryCard(4, false),
        new LotteryCard(5, false),
        new LotteryCard(6, false),
        new LotteryCard(7, false),
        new LotteryCard(8, false),
        new LotteryCard(9, false),
    ];

    return cards.sort(() => Math.random() - 0.5);
}

function renderSquares(squares) {
    let attempt = 0;
    const squareContainer = document.querySelector(".kontainer");
    const attemptDisplay = document.querySelector(".attempt-counter");

    squareContainer.innerHTML = "";
    attemptDisplay.textContent = "Спроба: 0 з 3";

    squares.forEach((item) => {
        const square = document.createElement("div");
        const squareIndex = document.createElement("h4");
        squareIndex.innerHTML = item.index;
        square.appendChild(squareIndex);
        square.classList.add("square");

        square.addEventListener("click", () => {
            attempt++;
            attemptDisplay.textContent = `Спроба: ${attempt} з 3`;
            item.handleTry(attempt, square, squareContainer);
        });


        squareContainer.appendChild(square);
    });
}

function restartGame() {
    const newCards = createCards();
    renderSquares(newCards);
}

renderSquares(createCards());
