import { useState } from "react"
export default function TextInput(){
    const [TextInputValue,setTextInputValue] = useState('')
    return ( 
        <section>
            <h2>Szövegbevitel</h2>
            <label htmlFor="textInput">Text</label>
            <input type="text" placeholder="Enter text here..."
                id="textInput"
                name="textInput"
                value={TextInputValue}
                    onChange={(o)=>setTextInputValue(o.target.value)}
            />
        </section>
    )
}