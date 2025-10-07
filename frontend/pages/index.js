export default function Home() {
  return (
    <div style={{
      backgroundColor: "#FFD6DF",                 // Soft Pink
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <img src="/logo.jpg" alt="BloomStory Label Logo"
        style={{ width: 150, marginBottom: 30 }} />
      <h1 style={{
        color: "#AA203C",                         // Rose Red
        fontFamily: "serif",
        fontSize: "3rem",
        textAlign: "center"
      }}>
        Welcome to BloomStory Label
      </h1>
      <p style={{
        color: "#232323",
        maxWidth: 400,
        textAlign: "center",
        fontSize: "1.2rem",
        marginTop: 16
      }}>
        Every thread tells a tale of renewal and grace.<br/>
        Discover our curated, elegant fashion for every moment of your journey.
      </p>
    </div>
  )
}
