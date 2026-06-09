<section class="schedule-page">

    <h1>Розклад занять</h1>

    <p class="subtitle">
        Оберіть день тижня
    </p>

    <div class="days">

        <button [class.active]="activeDay==='ПН'" (click)="selectDay('ПН')">ПН</button>
        <button [class.active]="activeDay==='ВТ'" (click)="selectDay('ВТ')">ВТ</button>
        <button [class.active]="activeDay==='СР'" (click)="selectDay('СР')">СР</button>
        <button [class.active]="activeDay==='ЧТ'" (click)="selectDay('ЧТ')">ЧТ</button>
        <button [class.active]="activeDay==='ПТ'" (click)="selectDay('ПТ')">ПТ</button>
        <button [class.active]="activeDay==='СБ'" (click)="selectDay('СБ')">СБ</button>
        <button [class.active]="activeDay==='НД'" (click)="selectDay('НД')">НД</button>

    </div>

    @if(activeDay === 'НД') {

        <div class="day-off">

            <h2>🌿 Неділя — вихідний день</h2>

            <p>
                Відпочиваємо, відновлюємо сили та готуємося до нового танцювального тижня.
            </p>

        </div>

    } @else {

        <div class="schedule-container">

            @for(item of lessons; track item) {

                <div class="lesson-card">

                    <h3>{{ item.style }}</h3>

                    <p>{{ item.time }}</p>

                    <a routerLink="/contacts" class="join-btn">
                        Записатися
                    </a>

                </div>

            }

        </div>

    }

</section>

<section class="dance-quiz">

    <h2>Знайди свій стиль танцю</h2>

    <div class="quiz-card">

        @if(quizStep === 0){

            <h3>Що тебе найбільше приваблює?</h3>

            <button (click)="answer(['hiphop','house'])">
                Енергія та драйв
            </button>

            <button (click)="answer(['heels','vogue'])">
                Стиль та впевненість
            </button>

            <button (click)="answer(['contemporary'])">
                Емоції та творчість
            </button>

            <button (click)="answer(['breakdance'])">
                Трюки та акробатика
            </button>

        }

        @if(quizStep === 1){

            <h3>Яку музику ти слухаєш частіше?</h3>

            <button (click)="answer(['kpop'])">
                K-Pop
            </button>

            <button (click)="answer(['hiphop'])">
                Hip-Hop
            </button>

            <button (click)="answer(['house'])">
                Electronic / House
            </button>

            <button (click)="answer(['contemporary'])">
                Спокійну та атмосферну
            </button>

        }

        @if(quizStep === 2){

            <h3>Що для тебе важливіше?</h3>

            <button (click)="answer(['jazzfunk'])">
                Вражати публіку
            </button>

            <button (click)="answer(['vogue'])">
                Самовираження
            </button>

            <button (click)="answer(['heels'])">
                Впевненість
            </button>

            <button (click)="answer(['breakdance'])">
                Розвиток фізичної форми
            </button>

        }

        @if(quizStep === 3){

            <h3>Який формат тобі ближчий?</h3>

            <button (click)="answer(['kpop'])">
                Командні постановки
            </button>

            <button (click)="answer(['waacking'])">
                Яскравий виступ
            </button>

            <button (click)="answer(['hiphop'])">
                Імпровізація
            </button>

            <button (click)="answer(['contemporary'])">
                Історія через танець
            </button>

        }

        @if(result){

            <div class="quiz-result">

                <h3>{{ result.title }}</h3>

                <p>{{ result.text }}</p>

                <a routerLink="/contacts" class="join-btn">
                    Записатися на пробне заняття
                </a>

                <button class="retry-btn"
                        (click)="restartQuiz()">
                    Пройти тест ще раз
                </button>

            </div>

        }

    </div>

</section>

<script>
const styles = {

    hiphop: {
        title: "Hip-Hop",
        text: "Тобі підійде Hip-Hop — енергійний вуличний стиль, свобода руху та імпровізація."
    },

    house: {
        title: "House",
        text: "House створений для тих, хто любить швидкий ритм, легкість та драйв."
    },

    break: {
        title: "Break Dance",
        text: "Тобі сподобається Break Dance — акробатика, силові елементи та складна техніка."
    },

    waacking: {
        title: "Waacking",
        text: "Яскравий та емоційний стиль з ефектною роботою рук і сценічністю."
    },

    heels: {
        title: "High Heels",
        text: "Жіночність, впевненість та красива сучасна хореографія."
    },

    jazzfunk: {
        title: "Jazz Funk",
        text: "Стиль для тих, хто любить шоу, яскравість та сучасні постановки."
    },

    vogue: {
        title: "Vogue",
        text: "Поєднання артистизму, модельних поз та самовираження."
    },

    kpop: {
        title: "K-Pop",
        text: "Ідеальний вибір для фанатів сучасної корейської музики та командних постановок."
    },

    contemporary: {
        title: "Contemporary",
        text: "Сучасний танець для тих, хто хоче передавати емоції через рух."
    }
};

function showResult(style) {
    document.getElementById('result').innerHTML = `
        <h3>Ваш стиль: ${styles[style].title}</h3>
        <p>${styles[style].text}</p>
    `;
}
</script>

<section class="trial-section">

    <h2>Готові розпочати свій танцювальний шлях?</h2>

    <p>
        Приєднуйтесь до нашої танцювальної родини.
        Ми допоможемо обрати стиль, групу та викладача саме для вас.
    </p>

    <a routerLink="/contacts" class="trial-btn">
        Записатися на пробне заняття
    </a>

</section>