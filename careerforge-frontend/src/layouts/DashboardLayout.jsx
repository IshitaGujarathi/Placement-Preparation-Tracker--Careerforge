import Layout from "../components/Layout";

// Thin wrapper so route definitions can import a semantically-named
// "DashboardLayout" while reusing the existing Layout component
// (navbar + sidebar + footer chrome) without duplicating markup.
export default function DashboardLayout({ children, mode, toggleTheme }) {
  return (
    <Layout mode={mode} toggleTheme={toggleTheme}>
      {children}
    </Layout>
  );
}
