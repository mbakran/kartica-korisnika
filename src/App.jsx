function App() {
  const user = {
    name: "Steph Curry",
    email: "scurry@email.com",
    image:
      "https://assets.newsweek.com/wp-content/uploads/2025/08/2682256-stephen-curry.jpg?w=1600&quality=80&webp=1",
  };

  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      <img
        src={user.image}
        alt="User"
        style={{
          padding: "6px",
          borderRadius: "12px",
          width: "500px",
        }}
      />

      <h2
        style={{
          border: "1px solid transparent",
          padding: "8px 0",
          borderRadius: "12px",
        }}
      >
        {user.name}
      </h2>

      <p
        style={{
          border: "1px solid transparent",
          padding: "6px 0",
          borderRadius: "12px",
        }}
      >
        {user.email}
      </p>

      <button
        type="button"
        style={{
          border: "1px solid #1b46d4ff",
          padding: "10px 14px",
          borderRadius: "12px",
        }}
      >
        Follow
      </button>
    </div>
  );
}

export default App;
