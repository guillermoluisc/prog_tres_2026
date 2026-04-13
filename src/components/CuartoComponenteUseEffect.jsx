import { useEffect } from "react"

function CuartoComponenteUseEffect(props) {

    useEffect(() => {
        console.log("El username cambió:", props.username)
    }, [props.username])

    return (
        <div>
            <h2>Cuarto Componente UseEffect</h2>
            <h3>Usuario: {props.username}</h3>
        </div>
    )
}

export default CuartoComponenteUseEffect