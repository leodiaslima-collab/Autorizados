
import React, { useState, useEffect } from 'react';
import { Student, AuthorizedPerson } from '../types';
import { UserIcon, EditIcon, SaveIcon, CancelIcon, PlusIcon, TrashIcon } from './Icons';

interface StudentCardProps {
  student: Student;
  studentIndex: number;
  className: string;
  onUpdateStudent: (studentIndex: number, student: Student, className: string) => void;
}

const shiftMap: { [key in 'I' | 'M' | 'T']: string } = {
    'I': 'Turno: Integral',
    'M': 'Turno: Manhã',
    'T': 'Turno: Tarde',
};

const StudentCard: React.FC<StudentCardProps> = ({ student, studentIndex, className, onUpdateStudent }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedStudent, setEditedStudent] = useState<Student>(student);

  useEffect(() => {
    setEditedStudent(student);
  }, [student]);

  const handleStudentInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditedStudent(prev => ({ ...prev, [name]: value }));
  };
  
  const handleAuthorizedChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const updatedAuthorized = [...editedStudent.authorized];
    updatedAuthorized[index] = { ...updatedAuthorized[index], [name]: value };
    setEditedStudent(prev => ({ ...prev, authorized: updatedAuthorized }));
  };

  const handleAddAuthorized = () => {
    setEditedStudent(prev => ({
      ...prev,
      authorized: [...prev.authorized, { name: '', relationship: '' }]
    }));
  };
  
  const handleRemoveAuthorized = (index: number) => {
    setEditedStudent(prev => ({
      ...prev,
      authorized: prev.authorized.filter((_, i) => i !== index)
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStudent(studentIndex, editedStudent, className);
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setEditedStudent(student);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <form onSubmit={handleSave} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg ring-2 ring-indigo-500 overflow-hidden">
        <div className="p-4 sm:p-6">
          <div className="mb-4">
            <label htmlFor={`name-${studentIndex}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nome do Aluno</label>
            <input
              type="text"
              id={`name-${studentIndex}`}
              name="name"
              value={editedStudent.name}
              onChange={handleStudentInfoChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-6">
            <label htmlFor={`shift-${studentIndex}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300">Turno</label>
            <select
              id={`shift-${studentIndex}`}
              name="shift"
              value={editedStudent.shift}
              onChange={handleStudentInfoChange}
              className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="I">Integral</option>
              <option value="M">Manhã</option>
              <option value="T">Tarde</option>
            </select>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Pessoas Autorizadas:</h4>
            <ul className="space-y-4">
              {editedStudent.authorized.map((person, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input type="text" name="name" placeholder="Nome" value={person.name} onChange={(e) => handleAuthorizedChange(index, e)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm w-full text-gray-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
                    <input type="text" name="relationship" placeholder="Parentesco" value={person.relationship} onChange={(e) => handleAuthorizedChange(index, e)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm w-full text-gray-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
                  </div>
                  <button type="button" onClick={() => handleRemoveAuthorized(index)} className="p-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={handleAddAuthorized} className="mt-4 flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200">
              <PlusIcon className="w-5 h-5 mr-1" />
              Adicionar Pessoa
            </button>
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700/50 px-4 py-3 sm:px-6 flex justify-end space-x-3">
          <button type="button" onClick={handleCancel} className="flex items-center px-4 py-2 border border-gray-300 dark:border-gray-500 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
            <CancelIcon className="w-4 h-4 mr-2" /> Cancelar
          </button>
          <button type="submit" className="flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            <SaveIcon className="w-4 h-4 mr-2" /> Salvar
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      <div className="p-4 sm:p-6 relative">
        <button 
          onClick={() => setIsEditing(true)} 
          className="absolute top-3 right-3 p-2 text-gray-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
          aria-label="Editar aluno"
        >
          <EditIcon className="w-5 h-5"/>
        </button>
        <div className="mb-4">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">{student.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{shiftMap[student.shift]}</p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Pessoas Autorizadas:</h4>
          {student.authorized.length > 0 ? (
            <ul className="space-y-3">
              {student.authorized.map((person, index) => (
                <li key={index} className="flex items-center">
                  <UserIcon className="w-5 h-5 text-indigo-500 dark:text-indigo-400 mr-3 flex-shrink-0" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline">
                     <span className="font-medium text-gray-700 dark:text-gray-200">{person.name}</span>
                     {person.relationship && (
                        <span className="text-xs sm:ml-2 mt-1 sm:mt-0 text-gray-500 dark:text-gray-400 capitalize bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">{person.relationship}</span>
                     )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400 italic">Nenhuma pessoa autorizada cadastrada.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
