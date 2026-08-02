import React from "react";

export class Dialog extends React.Component
{
    render() {
        return (
            <div style={{border: "2px solid grey", padding: 10, borderRaduis: 8}}>
                <h3>{this.title}</h3>
                <p>{this.message}</p>
            </div>
        )
    }
}

export class WelcomeDialog extends Dialog {
    constructor() {
        super();
        this.title = 'welcome';
        this.message = 'Hi there you won!';
    }
}

export function DialogContainer({ children }) {
    return (
        <div style={{border: "2px solid black", padding: 10, borderRaduis: 8}}>{children}</div>
    )
}

export function WelcomeDialogComposite() {
    return (
        <>
            <h3>Welcome!</h3>
            <p>You have won!!!</p>
        </>
    )
}

DialogContainer.Welcome = WelcomeDialogComposite