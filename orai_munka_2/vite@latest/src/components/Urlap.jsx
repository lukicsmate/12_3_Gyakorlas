import { useState } from 'react'

export default function Urlap() {
    const [formData, setFormData] = useState({
        name: '',
        sex: 'female',
        eye_color: 'green',
        tall: false,
        weight: false,
        ability: ''
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }
    const handleSubmit = (e) =>{
        e.preventDefault()
        console.log(formData)
    }
    return(
    <>
        <table>
            <tbody>
            <tr>
                <th>Name</th>
                <th>Value</th>
            </tr>

            <tr>
                <td>Name</td>
                <td><input type="text" name="name" value={formData.name} onChange={handleChange} /></td>
            </tr>

            <tr>
                <td>Sex</td>
                <td>
                    <div className="radio-group">
                        <label><input type="radio" name="sex" value="male" checked={formData.sex === 'male'} onChange={handleChange}/> Male</label>
                        <label><input type="radio" name="sex" value="female" checked={formData.sex === 'female'} onChange={handleChange}/> Female</label>
                    </div>
                </td>
            </tr>

            <tr>
                <td>Eye color</td>
                <td>
                    <select name="eye_color" value={formData.eye_color} onChange={handleChange}>
                        <option value="blue">blue</option>
                        <option value="green">green</option>
                        <option value="brown">brown</option>
                        <option value="hazel">hazel</option>
                    </select>
                </td>
            </tr>

            <tr>
                <td>Check all that apply</td>
                <td>
                    <div className="checkbox-group">
                        <label><input type="checkbox" name="tall" checked={formData.tall} onChange={handleChange}/> Over 6 feet tall</label>
                        <label><input type="checkbox" name="weight" checked={formData.weight} onChange={handleChange}/> Over 200 pounds</label>
                    </div>
                </td>
            </tr>

            <tr>
                <td colspan="2">
                    Describe your athletic ability:<br/>
                    <textarea name="ability" value={formData.ability} onChange={handleChange}></textarea>
                </td>
            </tr>

            <tr>
                <td colSpan="2" className="button-row">
                    <input type="submit" value="Enter my information"/>
                </td>
            </tr>
            </tbody>
        </table>

        </>
    )
    
}