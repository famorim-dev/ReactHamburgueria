import type React from "react";

export function Button({className = "", children, ...props} : React.ButtonHTMLAttributes<HTMLButtonElement>){
    return (
        <button {...props} className={`border-1 rounded-sm p-1 pl-28 pr-28 border-border font-title ${className}`}>
            {children}
        </button>
    )
}