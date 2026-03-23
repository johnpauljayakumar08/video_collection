import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { Upload } from 'lucide-react';

export default function UserProjects() {
  const { projects } = useAppContext();

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Assigned Projects</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  {project.type}
                </span>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h4>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{project.description}</p>
              <div className="text-xs text-gray-400 mb-6">
                {project.startDate} — {project.endDate}
              </div>
            </div>
            <Link
              to={`/upload/${project.id}`}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Upload Video
            </Link>
          </div>
        ))}
        {projects.length === 0 && (
          <div className="col-span-full p-8 text-center text-gray-500 bg-white rounded-lg border border-gray-200 border-dashed">
            No projects assigned to you yet.
          </div>
        )}
      </div>
    </div>
  );
}
