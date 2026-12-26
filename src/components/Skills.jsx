function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Adobe Photoshop", "Adobe Illustrator", "GitHub"]
  return (
    <div style={{ textAlign: "center", padding: "30px 20px" }}>
      <h2 style={{ color: "#203a43" }}>My Skills</h2>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "12px", marginTop: "20px" }}>
        {skills.map((skill) => (
          <span key={skill} style={{ backgroundColor: "white", padding: "10px 20px", borderRadius: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", color: "#203a43", fontWeight: "bold" }}>{skill}</span>
        ))}
      </div>
    </div>
  )
}
export default Skills