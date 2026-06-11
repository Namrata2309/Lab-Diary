import React, { useEffect, useState } from 'react';
import API from '../api';

const LabDiaryList = () => {

  const [entries, setEntries] = useState([]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState('');
  const [detailsData, setDetailsData] = useState(null);
  const [lightboxUrl, setLightboxUrl] = useState('');

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {

    try {

      const res = await API.get('/lab-diary');

      setEntries(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const getFileUrl = (url) => {
    const baseUrl = API.defaults.baseURL?.replace('/api', '') || '';
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    return `${baseUrl}${url}`;
  };

  const openDetails = async (entryId) => {
    try {
      setDetailsLoading(true);
      setDetailsError('');
      setDetailsOpen(true);

      const res = await API.get(`/lab-diary/${entryId}`);

      setDetailsData(res.data);
    } catch (error) {
      console.error(error);
      setDetailsError('Failed to load entry details.');
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeDetails = () => {
    setDetailsOpen(false);
    setDetailsData(null);
    setDetailsError('');
  };

  const openLightbox = (url) => {
    setLightboxUrl(url);
  };

  const closeLightbox = () => {
    setLightboxUrl('');
  };

  return (

    <div className="w-full">

      <div className="mx-auto w-full">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div className="inline-block mb-4">
            <div className="w-11 h-11 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center shadow-md">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-slate-900 tracking-tight sm:text-4xl">Lab Diary Entries</h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {entries.length} {entries.length === 1 ? 'entry' : 'entries'} recorded
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase text-slate-500">Data View</p>
            <p className="text-sm font-semibold text-slate-800">Latest records first</p>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-xl shadow-lg ring-1 ring-slate-200 overflow-hidden">

          {/* Empty State */}
          {entries.length === 0 ? (
            <div className="p-12 text-center">
              <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-lg font-medium text-slate-900 mb-1">No entries yet</h3>
              <p className="text-slate-600">Start by creating your first lab diary entry</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">

                <thead>
                  <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-b-2 border-slate-200">
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Callsheet</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">System</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Subsystem</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">PIU</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Unit/Card</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Component</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Failure</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Investigation</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Solution</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Remarks</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200">
                  {entries.map((entry, index) => (
                    <tr 
                      key={entry.id} 
                      className={`transition hover:bg-blue-50 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-blue-600">{entry.id}</td>
                      
                      <td className="px-6 py-4 text-sm text-slate-900 font-medium">
                        {entry.callsheet_code}
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-700">
                        <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                          {entry.system_name}
                        </span>
                        <span className="text-slate-500 ml-2 text-xs">({entry.system_code})</span>
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-700">
                        {entry.subsystem_name ? (
                          <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                            {entry.subsystem_name}
                          </span>
                        ) : (
                          <span className="text-slate-400 italic">—</span>
                        )}
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-700">
                        {entry.piu_name ? (
                          <span className="text-slate-900 font-medium">{entry.piu_name}</span>
                        ) : (
                          <span className="text-slate-400 italic">—</span>
                        )}
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-700">
                        {entry.unit_name ? (
                          <span className="text-slate-900 font-medium">{entry.unit_name}</span>
                        ) : (
                          <span className="text-slate-400 italic">—</span>
                        )}
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-700">
                        {entry.component_name ? (
                          <span className="text-slate-900 font-medium">{entry.component_name}</span>
                        ) : (
                          <span className="text-slate-400 italic">—</span>
                        )}
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-700 max-w-xs">
                        <p className="line-clamp-2">{entry.failure_description}</p>
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-700 max-w-xs">
                        <p className="line-clamp-2">{entry.investigation}</p>
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-700 max-w-xs">
                        <p className="line-clamp-2">{entry.solution}</p>
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-700 max-w-xs">
                        {entry.engineer_remark ? (
                          <p className="line-clamp-2">{entry.engineer_remark}</p>
                        ) : (
                          <span className="text-slate-400 italic">—</span>
                        )}
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
                        {new Date(entry.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                        <div className="text-xs text-slate-500">
                          {new Date(entry.created_at).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <button
                          type="button"
                          onClick={() => openDetails(entry.id)}
                          className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

        {/* Footer Info */}
        {entries.length > 0 && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <span className="font-semibold">Total Records:</span> {entries.length}
            </p>
          </div>
        )}

      </div>

      {detailsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 px-4 py-6">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Lab Diary Details</h2>
                <p className="text-sm text-slate-500">Full entry, parameters, and attachments</p>
              </div>
              <button
                type="button"
                onClick={closeDetails}
                className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            {detailsLoading && (
              <div className="py-10 text-center text-slate-500">Loading...</div>
            )}

            {!detailsLoading && detailsError && (
              <div className="py-10 text-center text-red-600">{detailsError}</div>
            )}

            {!detailsLoading && detailsData && (
              <div className="pt-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Callsheet</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {detailsData.entry.callsheet_code || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">System</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {detailsData.entry.system_name || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Subsystem</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {detailsData.entry.subsystem_name || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">PIU</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {detailsData.entry.piu_name || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Unit / Card</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {detailsData.entry.unit_name || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Component</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {detailsData.entry.component_name || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Failure Classification</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {detailsData.entry.failure_classification_name || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Reliability Category</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {detailsData.entry.reliability_category_name
                        ? `${detailsData.entry.reliability_category_code || ''} ${detailsData.entry.reliability_category_name}`.trim()
                        : '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Engineer</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {detailsData.entry.engineer_name
                        ? `${detailsData.entry.engineer_name}${detailsData.entry.engineer_code ? ` (${detailsData.entry.engineer_code})` : ''}`
                        : '—'}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4">
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Failure Description</p>
                    <p className="mt-2 text-sm text-slate-700 whitespace-pre-wrap">
                      {detailsData.entry.failure_description || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Investigation</p>
                    <p className="mt-2 text-sm text-slate-700 whitespace-pre-wrap">
                      {detailsData.entry.investigation || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Solution</p>
                    <p className="mt-2 text-sm text-slate-700 whitespace-pre-wrap">
                      {detailsData.entry.solution || '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Engineer Remark</p>
                    <p className="mt-2 text-sm text-slate-700 whitespace-pre-wrap">
                      {detailsData.entry.engineer_remark || '—'}
                    </p>
                  </div>
                </div>

                {detailsData.parameters.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-slate-900 mb-3">Component Parameters</h3>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      {detailsData.parameters.map((param) => (
                        <div key={param.id} className="rounded-lg border border-slate-200 p-3">
                          <p className="text-xs text-slate-500">{param.parameter_name}</p>
                          <p className="text-sm font-semibold text-slate-800">
                            {param.value || '—'} {param.unit || ''}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Investigation Attachments</h3>
                  {detailsData.images.investigation.length === 0 ? (
                    <p className="text-sm text-slate-500">No files uploaded.</p>
                  ) : (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {detailsData.images.investigation.map((url) => (
                        <div key={url} className="rounded-lg border border-slate-200 p-3">
                          {url.toLowerCase().endsWith('.pdf') ? (
                            <a
                              href={getFileUrl(url)}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                            >
                              View PDF
                            </a>
                          ) : (
                            <img
                              src={getFileUrl(url)}
                              alt="Investigation attachment"
                              className="h-40 w-full cursor-zoom-in rounded-md object-cover"
                              onClick={() => openLightbox(getFileUrl(url))}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Solution Attachments</h3>
                  {detailsData.images.solution.length === 0 ? (
                    <p className="text-sm text-slate-500">No files uploaded.</p>
                  ) : (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {detailsData.images.solution.map((url) => (
                        <div key={url} className="rounded-lg border border-slate-200 p-3">
                          {url.toLowerCase().endsWith('.pdf') ? (
                            <a
                              href={getFileUrl(url)}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                            >
                              View PDF
                            </a>
                          ) : (
                            <img
                              src={getFileUrl(url)}
                              alt="Solution attachment"
                              className="h-40 w-full cursor-zoom-in rounded-md object-cover"
                              onClick={() => openLightbox(getFileUrl(url))}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 px-4"
          onClick={closeLightbox}
        >
          <div className="relative max-h-[90vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-slate-700 shadow"
            >
              Close
            </button>
            <img
              src={lightboxUrl}
              alt="Full view"
              className="max-h-[90vh] w-auto rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}

    </div>

  );

};

export default LabDiaryList;