import Button from "./Button";

export function Variants() {
    return (
        <>
            <fieldset>
                <legend>Normal Button</legend>
                <Button>Send</Button>
            </fieldset>

            <fieldset>
                <legend>Outline Button</legend>
                <Button outline>Send</Button>
            </fieldset>

            <fieldset>
                <legend>Disabled Button</legend>
                <Button disabled>Send</Button>
            </fieldset>

            <fieldset>
                <legend>Wide Button</legend>
                <Button width={400}>Send</Button>
            </fieldset>

            <fieldset>
                <legend>Custom Button</legend>
                <Button className="custom-button">Custom Button</Button>
            </fieldset>
        </>
    );
}