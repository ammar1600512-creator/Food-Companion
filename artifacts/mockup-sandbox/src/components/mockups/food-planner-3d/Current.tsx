export function Current() {
  return (
    <main
      aria-label="Current Food Planner home screen"
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        padding: 18,
        background: "#e9eee5",
      }}
    >
      <img
        src="/__mockup/images/food-planner-current-home.jpg"
        alt="Current Food Planner screen with the featured chickpea bowl, weekly plan, recipe and grocery shortcuts, and bottom navigation"
        style={{
          display: "block",
          width: "min(100%, 402px)",
          height: "auto",
          borderRadius: 24,
          boxShadow: "0 24px 60px rgba(37, 75, 57, 0.2)",
        }}
      />
    </main>
  );
}
