import { Link } from "react-router-dom";

const AuthFooter = ({ text, linkLabel, linkTo }) => (
  <p style={styles.text}>
    {text}{" "}
    <Link to={linkTo} style={styles.link}>
      {linkLabel}
    </Link>
  </p>
);

const styles = {
  text: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "14px",
    color: "var(--text-secondary)",
  },
  link: {
    color: "var(--accent)",
    fontWeight: "600",
    textDecoration: "none",
  },
};

export default AuthFooter;