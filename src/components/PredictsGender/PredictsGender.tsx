import { useEffect, useState, type JSX } from "react";
import style from './PredictsGender.module.css'

export default function PredictsGender(): JSX.Element {
  const [name, setName] = useState<string>("");
  const [gender, setGender] = useState<string>("____");

  async function fetchGender(name: string) {
    const res = await fetch(`https://api.genderize.io/?name=${name}`);
    const obj = await res.json();

    setGender(obj.gender);
  }

  useEffect(() => { fetchGender(name) }, [name]);

  return (

    <div className={style.container}>
      <div className={style.containerFoto}>
        <img src="../PredictsFoto.jpg " alt="Foto" />
      </div>

      <h2 className={style.heading}> Прогнозирование пола по имени: </h2>

      <input className={style.input} type="text" placeholder="Введите Ваше имя" value={name} onChange={(e) => setName(e.target.value)} />

      <div className={style.answer}> Для имени: {name} предполагается {gender} гендер </div>
    </div>
  );
}
