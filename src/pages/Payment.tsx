import { useNavigate } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import { useState } from "react";
import { PaymentBackground } from "./background";
import "./payment.css";

const getValidStyle = (isValid: boolean | null): string => {
  if (isValid === null) {
    return "";
  }
  if (isValid) {
    return "is-valid";
  } else {
    return "is-invalid";
  }
};

const sleep = (ms: number) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const Payment = () => {
  const { reset, currentOrder } = useFilmStore();

  const navigate = useNavigate();

  const handleCloseClick = () => {
    navigate("/");
    reset();
  };

  const [isLoading, setisLoading] = useState<boolean>(false);

  const handlePayClick = async () => {
    setisLoading(true);
    await sleep(3000);
    setisLoading(false);
    if (Math.random() > 0.7) {
      setCardNumber("");
      setCardValid(false);
    } else {
      navigate("/pdf");
    }
  };

  const [cardNumber, setCardNumber] = useState<string>("1234123412341234");
  const [cardValid, setCardValid] = useState<boolean | null>(true);

  const handleCardNumberChange = (cn: string) => {
    setCardValid(cn.length === 16);
    setCardNumber(cn);
  };

  const [fio, setFio] = useState<string>("йцку");
  const [fioValid, setFioValid] = useState<boolean | null>(true);

  const handleFioChange = (fio: string) => {
    setFioValid(fio.length <= 40 && fio.length > 3);
    setFio(fio);
  };

  const [date, setDate] = useState<string>("2030");
  const [dateValid, setDateValid] = useState<boolean | null>(true);

  const handleDateChange = (d: string) => {
    setDateValid(d.length === 4);
    setDate(d);
  };

  const [cvv, setCvv] = useState<string>("123");
  const [cvvValid, setCvvValid] = useState<boolean | null>(true);

  const handleCvvChange = (cvv: string) => {
    setCvvValid(cvv.length === 3 && /^[0-9\b]+$/.test(cvv));
    setCvv(cvv);
  };

  const orderPrice: number =
    currentOrder?.tickets.reduce((acc, ticket) => acc + ticket.price, 0) ?? 0;

  const isFormValid = cardValid && fioValid && dateValid && cvvValid;

  return (
    <div className="d-flex flex-column gap-3 align-items-stretch payment-container">
      <PaymentBackground />
      <span style={{ marginTop: "50px" }} className="text-center display-4">
        Оплата
      </span>
      <button
        style={{ right: "10px", top: "10px" }}
        onClick={handleCloseClick}
        className="back-btn"
      >
        🗙
      </button>
      <div className="d-flex flex-column w-100 gap-3 px-3">
        <input
          className={"form-control " + getValidStyle(cardValid)}
          value={cardNumber}
          type="text"
          placeholder="Номер карты"
          onChange={(e) => {
            handleCardNumberChange(e.target.value);
          }}
        />
        <input
          className={"form-control " + getValidStyle(fioValid)}
          value={fio}
          type="text"
          placeholder="ФИО держателя карты"
          onChange={(e) => {
            handleFioChange(e.target.value);
          }}
        />
        <div className="d-flex flex-row gap-2">
          <input
            className={"form-control w-50 " + getValidStyle(dateValid)}
            value={date}
            type="text"
            placeholder="Дата окончания"
            onChange={(e) => {
              handleDateChange(e.target.value);
            }}
          />
          <input
            className={"form-control w-50 " + getValidStyle(cvvValid)}
            value={cvv}
            type="text"
            placeholder="Код CVV"
            onChange={(e) => {
              handleCvvChange(e.target.value);
            }}
          />
        </div>
      </div>
      <div className="d-flex flex-row gap-2 w-100 justify-content-between align-items-center mt-5 px-3">
        <span className="display-4 text-success-info">{orderPrice}₽</span>
        <button
          disabled={!isFormValid || isLoading}
          onClick={handlePayClick}
          className="btn btn-outline-light btn-success rounded-pill px-3 w-50"
        >
          {isLoading ? "Оплачиваем..." : "Оплатить"}
        </button>
      </div>
    </div>
  );
};
