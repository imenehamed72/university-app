import { createContext, useState } from "react";
import { initialEtudiants } from "../data/student";
import { getStudents, addStudent, updateStudent, deleteStudent } from "../services/studentService";
export const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(initialEtudiants);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  function ajouterEtudiant(nouvelEtudiant) {
    const nouvelId =
      etudiants.length > 0 ? Math.max(...etudiants.map((e) => e.id)) + 1 : 1;
    setEtudiants([...etudiants, { ...nouvelEtudiant, id: nouvelId }]);
  }

  function supprimerEtudiant(id) {
    setEtudiants(etudiants.filter((e) => e.id !== id));
  }

  function modifierEtudiant(etudiantModifie) {
    setEtudiants(
      etudiants.map((e) => (e.id === etudiantModifie.id ? etudiantModifie : e)),
    );
  }

  return (
    <StudentContext.Provider
      value={{ etudiants, ajouterEtudiant, supprimerEtudiant, modifierEtudiant }}
    >
      {children}
    </StudentContext.Provider>
  );
}