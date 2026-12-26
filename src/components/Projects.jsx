function Projects() {
  const projects = [
    { title: "Portfolio Website", description: "My first React portfolio landing page made for Bano Qabil assignment.", tech: "React, JavaScript, CSS" },
    { title: "Social Media Designs", description: "Designed social media posts for United Food including Biryani and Zinger Burger posters.", tech: "Adobe Photoshop, Illustrator" },
    { title: "Landing Page", description: "A clean and responsive landing page with Navbar, Hero and Footer sections.", tech: "HTML, CSS, JavaScript" },
  ]
  return (
    <div style={{ textAlign: "center", padding: "30px 20px 50px" }}>
      <h2 style={{ color: "#203a43" }}>My Projects</h2>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px", marginTop: "25px" }}>
        {projects.map((project) => (
          <div key={project.title} style={{ backgroundColor: "white", width: "260px", padding: "25px", borderRadius: "15px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", textAlign: "left" }}>
            <h3 style={{ color: "#203a43" }}>{project.title}</h3>
            <p style={{ color: "#555", lineHeight: "1.6" }}>{project.description}</p>
            <p style={{ color: "#2c5364", fontWeight: "bold", fontSize: "14px" }}>{project.tech}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Projects