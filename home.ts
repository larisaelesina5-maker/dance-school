/* =========================
   SECTION
========================= */

.enroll-section {
    padding: 120px 8%;

    background:
            linear-gradient(
                    180deg,
                    #f8fafc 0%,
                    #eef2f7 100%
            );
}

/* =========================
   CARD
========================= */

.enroll-card {
    max-width: 1400px;

    margin: 0 auto;

    display: grid;
    grid-template-columns: 1fr 1fr;

    overflow: hidden;

    border-radius: 30px;

    background: white;

    box-shadow:
            0 25px 60px rgba(0,0,0,.08);
}

/* =========================
   LEFT SIDE
========================= */

.enroll-info {
    padding: 70px;

    background:
            linear-gradient(
                    135deg,
                    #1f2a44,
                    #2c3e63
            );

    color: white;

    display: flex;
    flex-direction: column;
    justify-content: center;
}

.badge {
    width: fit-content;

    padding: 10px 18px;

    border-radius: 999px;

    background: rgba(255,255,255,.12);

    backdrop-filter: blur(10px);

    font-size: 13px;
    font-weight: 600;

    letter-spacing: 1px;

    margin-bottom: 25px;
}

.enroll-info h2 {
    font-size: 52px;

    line-height: 1.1;

    margin-bottom: 25px;
}

.enroll-info p {
    font-size: 18px;

    line-height: 1.8;

    color: rgba(255,255,255,.85);

    margin-bottom: 35px;
}

.advantages-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.advantages-list div {
    font-size: 17px;
}

/* =========================
   FORM & GRID ROWS
========================= */

.enroll-form {
    padding: 70px;

    display: flex;
    flex-direction: column;

    gap: 24px;
}

/* Нові стилі для групування полів у рядки */
.form-row {
    display: flex;
    gap: 20px;
    width: 100%;
}

.form-row .field {
    flex: 1;
}

/* Спеціальна пропорція 30% на 70% для Статі та Віку */
.flex-30-70 .field:nth-child(1) {
    flex: 0 0 30%;
}
.flex-30-70 .field:nth-child(2) {
    flex: 0 0 calc(70% - 20px);
}

.field {
    display: flex;
    flex-direction: column;

    gap: 10px;
}

.field label {
    color: #1f2a44;

    font-size: 15px;
    font-weight: 600;
}

.field input,
.field select {
    height: 58px;

    border: 2px solid #e2e8f0;

    border-radius: 14px;

    padding: 0 18px;

    font-size: 16px;

    transition: .25s ease;

    background: #fff;
    width: 100%;
    box-sizing: border-box;
}

/* Стиль для дефолтного (необраного) стану селекту */
.field select:invalid {
    color: #94a3b8;
}

.field input:focus,
.field select:focus {
    outline: none;

    border-color: #ff7a18;

    box-shadow:
            0 0 0 4px rgba(255,122,24,.15);
}

/* =========================
   BUTTON
========================= */

.enroll-form button {
    height: 62px;

    border: none;

    border-radius: 14px;

    background:
            linear-gradient(
                    135deg,
                    #ff7a18,
                    #ff9d4d
            );

    color: white;

    font-size: 17px;
    font-weight: 700;

    cursor: pointer;

    transition: .25s ease;

    margin-top: 10px;
}

.enroll-form button:hover {
    transform: translateY(-3px);

    box-shadow:
            0 15px 30px rgba(255,122,24,.3);
}

/* =========================
   DARK THEME
========================= */

.dark-theme .enroll-section {
    background:
            linear-gradient(
                    180deg,
                    #0f172a,
                    #111827
            );
}

.dark-theme .enroll-card {
    background: #1e293b;
}

.dark-theme .field label {
    color: #f1f5f9;
}

.dark-theme .field input,
.dark-theme .field select {
    background: #0f172a;

    border-color: #334155;

    color: white;
}

.dark-theme .field input::placeholder {
    color: #94a3b8;
}

.dark-theme .field select option {
    background: #1e293b;
    color: white;
}

/* =========================
   MOBILE RESPONSIVE
========================= */

@media (max-width: 1000px) {

    .enroll-card {
        grid-template-columns: 1fr;
    }

    .enroll-info,
    .enroll-form {
        padding: 40px;
    }

    .enroll-info h2 {
        font-size: 38px;
    }
}

@media (max-width: 600px) {
    /* Перетворюємо горизонтальні рядки на вертикальні на смартфонах */
    .form-row, 
    .form-row.flex-30-70 {
        flex-direction: column;
        gap: 24px;
    }
    
    .flex-30-70 .field:nth-child(1),
    .flex-30-70 .field:nth-child(2) {
        flex: 1;
    }
}