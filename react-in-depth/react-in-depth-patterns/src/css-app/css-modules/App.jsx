import styles from "./app.module.css";
import Button from "./Button";

function App() {
  return (
    <>
    <h1>CSS Module</h1>
      <fieldset>
        <legend>Normal button</legend>
        <Button>Send</Button>
      </fieldset>
      <fieldset>
        <legend>Outline button</legend>
        <Button outline>Send</Button>
      </fieldset>
      <fieldset>
        <legend>Disabled button</legend>
        <Button disabled>Send</Button>
      </fieldset>
      <fieldset>
        <legend>Wide button</legend>
        <Button width={400}>Send</Button>
      </fieldset>
      <fieldset>
        <legend>Custom button</legend>
        <Button className={styles["custom-button"]}>Send</Button>
      </fieldset>
    </>
  );
}

export default App;