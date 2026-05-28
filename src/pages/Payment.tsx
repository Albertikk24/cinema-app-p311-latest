import { useNavigate } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import { useState } from "react";
import { PaymentBackground } from "../components/background";
import "./payment.css";

const getValidStyle = (isValid: boolean | null): string => {
  if (isValid === null) return "";
  return isValid ? "is-valid" : "is-invalid";
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Валидация номера карты (16 цифр, с пробелами или без)
const validateCardNumber = (value: string): boolean => {
  const digits = value.replace(/\s/g, "");
  return /^\d{16}$/.test(digits);
};

// Валидация CVV (3 цифры)
const validateCVV = (value: string): boolean => {
  return /^\d{3}$/.test(value);
};

// Валидация даты (MM/YY или MMDD или 4 цифры)
const validateDate = (value: string): boolean => {
  const digits = value.replace(/\D/g, "");
  if (digits.length !== 4) return false;
  const month = parseInt(digits.substring(0, 2), 10);
  const year = parseInt(digits.substring(2, 4), 10);
  if (month < 1 || month > 12) return false;
  const currentYear = new Date().getFullYear() % 100;
  return year >= currentYear;
};

// Валидация ФИО (от 3 до 40 символов, только буквы и пробелы)
const validateFio = (value: string): boolean => {
  return value.length >= 3 && value.length <= 40 && /^[а-яА-Яa-zA-Z\s]+$/.test(value);
};

export const Payment = () => {
  const { reset, currentOrder } = useFilmStore();
  const navigate = useNavigate();

  // Проверка на null
  if (!currentOrder || currentOrder.tickets.length === 0) {
    navigate("/");
    return null;
  }

  const handleCloseClick = () => {
    navigate("/");
    reset();
  };

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const [cardNumber, setCardNumber] = useState<string>("");
  const [cardValid, setCardValid] = useState<boolean | null>(null);

  const [fio, setFio] = useState<string>("");
  const [fioValid, setFioValid] = useState<boolean | null>(null);

  const [date, setDate] = useState<string>("");
  const [dateValid, setDateValid] = useState<boolean | null>(null);

  const [cvv, setCvv] = useState<string>("");
  const [cvvValid, setCvvValid] = useState<boolean | null>(null);

  const handleCardNumberChange = (cn: string) => {
    // Форматируем с пробелами каждые 4 цифры
    let digits = cn.replace(/\s/g, "").slice(0, 16);
    let formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    setCardNumber(formatted);
    setCardValid(validateCardNumber(digits));
  };

  const handleFioChange = (fioValue: string) => {
    setFio(fioValue);
    setFioValid(validateFio(fioValue));
  };

  const handleDateChange = (d: string) => {
    const digits = d.replace(/\D/g, "").slice(0, 4);
    setDate(digits);
    setDateValid(validateDate(digits));
  };

  const handleCvvChange = (cvvValue: string) => {
    const digits = cvvValue.replace(/\D/g, "").slice(0, 3);
    setCvv(digits);
    setCvvValid(validateCVV(digits));
  };

  const handlePayClick = async () => {
    setIsLoading(true);
    setErrorMessage("");
    await sleep(2000);
    setIsLoading(false);

    // Симуляция оплаты (90% успеха)
    if (Math.random() > 0.9) {
      setErrorMessage("Ошибка оплаты. Попробуйте другую карту.");
      setCardNumber("");
      setCardValid(false);
    } else {
      navigate("/pdf");
    }
  };

  const orderPrice: number = currentOrder.tickets.reduce((acc, ticket) => acc + ticket.price, 0);
  const isFormValid = cardValid && fioValid && dateValid && cvvValid;

  return (
    <div className="d-flex flex-column gap-3 align-items-stretch payment-container">
      <PaymentBackground />
      <span style={{ marginTop: "50px" }} className="text-center display-4">
        Оплата
      </span>
      <button
        style={{ position: "absolute", right: "10px", top: "10px" }}
        onClick={handleCloseClick}
        className="back-btn"
        aria-label="Закрыть"
      >
        🗙
      </button>

      <div className="d-flex flex-column w-100 gap-3 px-3">
        <input
          className={"form-control " + getValidStyle(cardValid)}
          value={cardNumber}
          type="text"
          placeholder="Номер карты (16 цифр)"
          onChange={(e) => handleCardNumberChange(e.target.value)}
          aria-label="Номер карты"
        />
        <input
          className={"form-control " + getValidStyle(fioValid)}
          value={fio}
          type="text"
          placeholder="ФИО держателя карты"
          onChange={(e) => handleFioChange(e.target.value)}
          aria-label="ФИО держателя карты"
        />
        <div className="d-flex flex-row gap-2">
          <input
            className={"form-control w-50 " + getValidStyle(dateValid)}
            value={date}
            type="text"
            placeholder="ММ/ГГ"
            onChange={(e) => handleDateChange(e.target.value)}
            aria-label="Дата окончания"
          />
          <input
            className={"form-control w-50 " + getValidStyle(cvvValid)}
            value={cvv}
            type="password"
            placeholder="CVV"
            maxLength={3}
            onChange={(e) => handleCvvChange(e.target.value)}
            aria-label="Код CVV"
          />
        </div>
        {errorMessage && (
          <div className="alert alert-danger text-center">{errorMessage}</div>
        )}
      </div>

      <div className="d-flex flex-row gap-2 w-100 justify-content-between align-items-center mt-5 px-3">
        <span className="display-4 text-success-info">{orderPrice} ₽</span>
        <button
          disabled={!isFormValid || isLoading}
          onClick={handlePayClick}
          className="btn btn-success rounded-pill px-3 w-50"
        >
          {isLoading ? "Оплачиваем..." : "Оплатить"}
        </button>
      </div>
    </div>
  );
};