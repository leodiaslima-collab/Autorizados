
import React, { useState, useMemo } from 'react';
import { SCHOOL_DATA } from './constants';
import StudentCard from './components/StudentCard';
import { SearchIcon } from './components/Icons';
import { SchoolClass, Student } from './types';

const App: React.FC = () => {
  const [schoolData, setSchoolData] = useState<SchoolClass[]>(SCHOOL_DATA);
  const [activeClass, setActiveClass] = useState<string>(schoolData[0]?.name || '');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleUpdateStudent = (studentIndex: number, updatedStudent: Student, className: string) => {
    setSchoolData(prevData => {
      const newData = prevData.map(schoolClass => {
        if (schoolClass.name === className) {
          const newStudents = [...schoolClass.students];
          newStudents[studentIndex] = updatedStudent;
          return { ...schoolClass, students: newStudents };
        }
        return schoolClass;
      });
      return newData;
    });
  };

  const currentClassData = useMemo(() => schoolData.find(c => c.name === activeClass), [schoolData, activeClass]);
  const studentsWithOriginalIndex = useMemo(() => 
    currentClassData ? currentClassData.students.map((student, index) => ({ student, originalIndex: index })) : [],
    [currentClassData]
  );
  
  const filteredStudents = useMemo(() => {
    if (!searchTerm) {
      return studentsWithOriginalIndex;
    }
    return studentsWithOriginalIndex.filter(({ student }) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [studentsWithOriginalIndex, searchTerm]);

  const handleClassChange = (className: string) => {
    setActiveClass(className);
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-3">
                 <div className="flex items-center">
                    <img src="https://storage.googleapis.com/aai-web-samples/logo-emei-esperanca.png" alt="EMEI Esperança Logo" className="h-12 mr-3" />
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Autorizados a retirar</h1>
                 </div>
            </div>
            <div className="overflow-x-auto">
                 <nav className="flex border-b border-gray-200 dark:border-gray-700">
                    {schoolData.map(schoolClass => (
                        <button
                        key={schoolClass.name}
                        onClick={() => handleClassChange(schoolClass.name)}
                        className={`py-3 px-4 text-sm sm:text-base font-medium whitespace-nowrap transition-colors duration-200 ${
                            activeClass === schoolClass.name
                            ? 'border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white'
                        }`}
                        >
                        {schoolClass.name}
                        </button>
                    ))}
                 </nav>
            </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-6">
            <div className="relative">
                 <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <SearchIcon className="w-5 h-5 text-gray-400" />
                 </span>
                 <input
                    type="text"
                    placeholder={`Buscar aluno em ${activeClass}...`}
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>
        </div>

        {currentClassData && (
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{currentClassData.name}</h2>
            <p className="text-gray-600 dark:text-gray-400">{filteredStudents.length} de {currentClassData.students.length} alunos</p>
          </div>
        )}

        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredStudents.map(({ student, originalIndex }) => (
              <StudentCard 
                key={`${activeClass}-${originalIndex}`} 
                student={student} 
                studentIndex={originalIndex}
                className={activeClass}
                onUpdateStudent={handleUpdateStudent}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400">Nenhum aluno encontrado com o termo "{searchTerm}".</p>
          </div>
        )}
      </main>
      <footer className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
        <p>Desenvolvido com ❤️ para a segurança das crianças.</p>
      </footer>
    </div>
  );
};

export default App;
