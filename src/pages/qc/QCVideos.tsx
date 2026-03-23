import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ExternalLink, CheckCircle, XCircle } from 'lucide-react';

export default function QCVideos() {
  const { videos, projects, updateVideoStatus } = useAppContext();
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [remarks, setRemarks] = useState('');

  const handleUpdateStatus = (videoId: string, status: 'Approved' | 'Rejected') => {
    updateVideoStatus(videoId, status, remarks);
    setSelectedVideo(null);
    setRemarks('');
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Review Videos</h3>

      <div className="bg-white shadow overflow-hidden sm:rounded-md border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date/User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project/Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Link</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {videos.map((video) => {
                const project = projects.find((p) => p.id === video.projectId);
                return (
                  <React.Fragment key={video.id}>
                    <tr className={selectedVideo === video.id ? 'bg-indigo-50' : ''}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{video.userName}</div>
                        <div className="text-sm text-gray-500">{video.date}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{project?.name}</div>
                        <div className="text-sm text-gray-500">{video.videoCategory}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-xs text-gray-500">
                          {video.deviceName} • {video.videoQuality} • {video.fps}fps
                        </div>
                        <div className="text-xs text-gray-500">
                          Type: {video.videoType} • Count: {video.videoCount}
                        </div>
                      </td>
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
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => {
                            setSelectedVideo(selectedVideo === video.id ? null : video.id);
                            setRemarks(video.remarks);
                          }}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                    {selectedVideo === video.id && (
                      <tr className="bg-indigo-50/50">
                        <td colSpan={6} className="px-6 py-4">
                          <div className="flex flex-col gap-4 max-w-3xl">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                              <textarea
                                value={remarks}
                                onChange={(e) => setRemarks(e.target.value)}
                                placeholder="Add review remarks..."
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                                rows={3}
                              />
                            </div>
                            <div className="flex gap-3">
                              <button
                                onClick={() => handleUpdateStatus(video.id, 'Approved')}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium"
                              >
                                <CheckCircle className="w-4 h-4" />
                                Approve
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(video.id, 'Rejected')}
                                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-medium"
                              >
                                <XCircle className="w-4 h-4" />
                                Reject
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
              {videos.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    No videos uploaded yet.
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
