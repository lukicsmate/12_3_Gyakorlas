import { useState } from 'react'

export default function CheckBoxInput(){
    const [selectedFruits, setSelectedFruits] = useState([])

    const handleCheckboxChange = (e) => {
        const { checked, value } = e.target
        setSelectedFruits((currentFruits) =>
            checked
                ? [...currentFruits, value]
                : currentFruits.filter((fruit) => fruit !== value)
        )
    }

    return (
        <section>
            <h2>Jelölőnégyzet</h2>
            <p>Kedvenc gyümölcs kiválasztása:</p>
            {["Alma","Banán", "Cseresznye", "Dinnye", "Málna"].map((gyumolcs) => (
                <label key={gyumolcs}>
                    <input
                        type="checkbox"
                        name="gyumolcs"
                        value={gyumolcs}
                        checked={selectedFruits.includes(gyumolcs)}
                        onChange={handleCheckboxChange}
                    />
                    {gyumolcs}
                </label>
            ))}
        </section>
    )
}