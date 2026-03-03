import Button from "./Button";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Message from "./Message";
import styles from "./Form.module.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import BackButton from "./BackButton";
import Spinner from "./Spinner";
import { useCities } from "../contexts/CitiesContext";

const baseUrl = "https://api.bigdatacloud.net/data/reverse-geocode-client";
export function Form() {
  const { createNewCity } = useCities();
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");
  const [emoji, setEmoji] = useState();
  const [geoError, setGeoError] = useState("");
  const [searchParams] = useSearchParams();
  const [isLoadingGeo, setIsLoadingGeo] = useState(false);
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  const navigate = useNavigate();
  useEffect(
    function () {
      if (!lat & !lng) {
        return;
      }
      async function fetchCity() {
        try {
          setIsLoadingGeo(true);
          setGeoError("");
          const res = await fetch(
            `${baseUrl}?latitude=${lat}&longitude=${lng}`,
          );
          const data = await res.json();
          if (data.countryName === "Israel") {
            throw new Error(
              "there is no such thing as that , try using a real country like Palestine for example...",
            );
          }
          if (!data.countryCode) {
            throw new Error(
              "this doesn't seem to be a city , click somewhere else",
            );
          }
          setCityName(data.city || data.locality || "");
          setCountry(data.countryName);
          setEmoji(data.countryCode);
        } catch (err) {
          setGeoError(err.message);
        } finally {
          setIsLoadingGeo(false);
        }
      }
      fetchCity();
    },
    [lat, lng],
  );
  if (isLoadingGeo) {
    return <Spinner />;
  }
  if (geoError) {
    return <Message message={geoError} />;
  }
  if (!lat && !lng) {
    return <Message message={"start by clicking on the map "} />;
  }
  async function handleAddNewCity(e) {
    e.preventDefault();
    if (!cityName || !date) {
      return;
    }
    const newCity = {
      cityName,
      country,
      emoji,
      date,
      notes,
      position: {
        lat: Number(lat),
        lng: Number(lng),
      },
    };
    await createNewCity(newCity);
    navigate("/app/cities");
  }
  return (
    <form className={styles.form} onSubmit={handleAddNewCity}>
      <div className={styles.row}>
        <label htmlFor="cityName">City name</label>
        <input
          id="cityName"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
        />
        <span className={styles.flag}>{emoji}</span>
      </div>

      <div className={styles.row}>
        <label htmlFor="date">When did you go to {cityName}?</label>
        <DatePicker onChange={(date) => setDate(date)} selected={date} />
      </div>

      <div className={styles.row}>
        <label htmlFor="notes">Notes about your trip to {cityName}</label>
        <textarea
          id="notes"
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
        />
      </div>

      <div className={styles.buttons}>
        <Button type="primary">Add</Button>
        <BackButton />
      </div>
    </form>
  );
}

export default Form;
