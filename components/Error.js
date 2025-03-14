const Error = () => {
  return (
    <div
      style={{
        margin: 0,
        fontFamily: "'Arial', sans-serif",
        background: "linear-gradient(to bottom, #a8c0ff, #3f2b96)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "600px" }}>
        <h1
          style={{
            fontSize: "6rem",
            margin: 0,
            animation: "fadeIn 2s ease",
          }}
        >
          404
        </h1>
        <p
          style={{
            fontSize: "1.5rem",
            margin: "10px 0 20px",
          }}
        >
          Oops! The page you're looking for doesn't exist.
        </p>
        <a
          href="/"
          style={{
            textDecoration: "none",
            background: "white",
            color: "#3f2b96",
            padding: "12px 24px",
            borderRadius: "25px",
            fontSize: "1rem",
            fontWeight: "bold",
            transition: "background-color 0.3s ease",
          }}
        >
          Back to Home
        </a>
      </div>
    </div>
  );
};

export default Error;
