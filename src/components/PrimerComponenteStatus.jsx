import { useState } from "react"
import SegundoComponenteStatus from "./SegundoComponenteStatus"
import TercerComponenteInput from "./TercerComponenteInput"
import CuartoComponenteUseEffect from "./CuartoComponenteUseEffect"
function PrimerComponenteStatus() {

    const [user, setUser] = useState('Activo')
    const [contador, setContador] = useState(0)
    const [inputValue, setInputValue] = useState('')
    const [textLabel, setTextLabel] = useState('')

    return (
        <div>
            <button onClick={() => user=='Activo' ? setUser('Desactivo') : setUser('Activo')}>Cambiar Nombre</button>
            <button onClick={() => setContador(contador + 1)}>Incrementar Contador</button>
            <h1>Contador: {contador}</h1>
                <SegundoComponenteStatus user={user}/>

                {/* ejercicio entre todos es:  hagamos un sumador que en un h1 se muestre un contador al precioner el botón */}
                {/* ejercicio entre todos es:  hagamos un restador que en un h1 se muestre un contador al precioner el botón */}
                {/* ejercicio entre todos es:  hagamos un multiplicador que en un h1 se muestre un contador al precioner el botón */}
                
                {/* Ahora usemos input para mostrar lo que ingresa el usuario en otro lado */}
                <TercerComponenteInput user={inputValue} text={textLabel} onUserChange={setInputValue} onLabelChange={setTextLabel}/>
                <CuartoComponenteUseEffect username={textLabel} />

        </div>
    )
}

export default PrimerComponenteStatus