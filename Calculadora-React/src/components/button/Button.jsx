import React from "react";
import styles from "./button.module.css";

function Button({label, onClick, type="default"}){
    return(
        <>
            <button className={`${styles.button} ${styles[type]}`} onClick={onClick} >
                {label}
            </button>
        </>
    )

}
export default Button;