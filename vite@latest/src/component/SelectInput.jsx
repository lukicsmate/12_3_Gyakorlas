import { useState } from "react"

export default function SelectInput(){
    const varosok = ["budapest", "debrecen", "szeged"];
    const [kivalasztottVaros,setVaros] = useState("");

    return(
        <section>
            <h2>Legördülő menu</h2>
            <label htmlFor="varosSelect">Válasszon várost</label>
            <select
                name="varos"
                id="varosSelect"
                value={kivalasztottVaros}
                onChange={(e)=> setVaros(e.target.value)}
            >
                <option value="">válasszon</option>
                {varosok.map((varos) => (
                    <option key={varos} value={varos}>{varos}</option>
                ))}
            </select>

        </section>
    )
}