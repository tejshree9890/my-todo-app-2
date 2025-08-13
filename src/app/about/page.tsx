// src/app/about/page.tsx
export default function AboutPage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#0070f3", fontSize: "2rem", marginBottom: "1rem" }}>
        About Us
      </h1>
      <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
        Welcome to our Todo App! This project is built using{" "}
        <strong>Next.js 14</strong> with the App Router.  
        It allows you to add, delete, and manage your tasks easily.  
        The goal of this app is to help you stay productive and organized.
      </p>

      <section style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
          Our Mission
        </h2>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
          We believe that good task management can make life much easier.  
          This app is simple, fast, and free to use.  
          Whether you’re working on personal goals or professional projects,
          we’ve got you covered!
        </p>
      </section>
    </main>
  );
}
