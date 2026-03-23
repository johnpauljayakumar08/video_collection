import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { ArrowLeft } from 'lucide-react';

export default function UploadVideo() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, addVideo } = useAppContext();

  const project = projects.find((p) => p.id === projectId);

  const [formData, setFormData] = useState({
    videoCategory: 'Kitchen' as any,
    videoLink: '',
    deviceName: '',
    originalTimestamp: '',
    timestamps: '',
    fps: 30,
    videoQuality: '1080p',
    videoType: 'MP4',
    videoCount: 1,
  });

  if (!project) {
    return <div>Project not found</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addVideo({
      projectId: project.id,
      ...formData,
    });
    navigate('/uploads');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Upload Video</h2>
          <p className="text-sm text-gray-500">Project: {project.name}</p>
        </div>
      </div>

      <div className="bg-white shadow sm:rounded-lg border border-gray-200">
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">Video Link (Drive/Cloud URL)</label>
              <input
                type="url"
                required
                placeholder="https://drive.google.com/..."
                value={formData.videoLink}
                onChange={(e) => setFormData({ ...formData, videoLink: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Video Category</label>
              <select
                value={formData.videoCategory}
                onChange={(e) => setFormData({ ...formData, videoCategory: e.target.value as any })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              >
                <option value="Kitchen">Kitchen</option>
                <option value="Outdoor">Outdoor</option>
                <option value="Bedroom">Bedroom</option>
                <option value="Livingroom">Livingroom</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Device Name</label>
              <input
                type="text"
                required
                placeholder="e.g., iPhone 13 Pro"
                value={formData.deviceName}
                onChange={(e) => setFormData({ ...formData, deviceName: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Original Timestamp</label>
              <input
                type="datetime-local"
                required
                value={formData.originalTimestamp}
                onChange={(e) => setFormData({ ...formData, originalTimestamp: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Time stamps (Duration/Segments)</label>
              <input
                type="text"
                required
                placeholder="00:00 - 05:30"
                value={formData.timestamps}
                onChange={(e) => setFormData({ ...formData, timestamps: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">FPS</label>
              <input
                type="number"
                required
                min="1"
                value={formData.fps}
                onChange={(e) => setFormData({ ...formData, fps: parseInt(e.target.value) })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Video Quality</label>
              <select
                value={formData.videoQuality}
                onChange={(e) => setFormData({ ...formData, videoQuality: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              >
                <option value="720p">720p</option>
                <option value="1080p">1080p</option>
                <option value="4K">4K</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Video Type</label>
              <select
                value={formData.videoType}
                onChange={(e) => setFormData({ ...formData, videoType: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              >
                <option value="MP4">MP4</option>
                <option value="MOV">MOV</option>
                <option value="AVI">AVI</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Video Count</label>
              <input
                type="number"
                required
                min="1"
                value={formData.videoCount}
                onChange={(e) => setFormData({ ...formData, videoCount: parseInt(e.target.value) })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 shadow-sm"
            >
              Submit Video
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
