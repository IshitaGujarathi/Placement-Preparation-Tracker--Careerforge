import RoutesComponent from "./routes";

export default function App({ mode, toggleTheme }) {

  return (
    <RoutesComponent
      mode={mode}
      toggleTheme={toggleTheme}
    />
  );

}
