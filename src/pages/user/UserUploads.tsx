import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { ExternalLink } from 'lucide-react';

export default function UserUploads() {
  const { videos, currentUser, projects } = useAppContext();

  const myVideos = videos.filter((v) => v.userId === currentUser?.id);

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">My Uploads</h3>

      <div className="bg-white shadow overflow-hidden sm:rounded-md border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Link</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Remarks</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {myVideos.map((video) => {
                const project = projects.find((p) => p.id === video.projectId);
                return (
                  <tr key={video.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{video.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {project?.name || 'Unknown'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{video.videoCategory}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600">
                      <a href={video.videoLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
                        View <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          video.status === 'Approved'
                            ? 'bg-green-100 text-green-800'
                            : video.status === 'Rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {video.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                      {video.remarks || '-'}
                    </td>
                  </tr>
                );
              })}
              {myVideos.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    You haven't uploaded any videos yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
