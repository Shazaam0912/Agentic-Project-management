import { FileText, Folder, Plus, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import { useData } from '../context/DataContext';

export const Documents = () => {
    const { documents, folders, activeDocId, setActiveDocId, createDocument, updateDocument } = useData();

    const activeDoc = documents.find(d => d.id === activeDocId);

    return (
        <div className="h-full flex bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <button
                        onClick={() => createDocument('Untitled Document')}
                        className="w-full flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border-2 border-primary text-primary px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow-md"
                    >
                        <Plus className="w-4 h-4" />
                        New Document
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-3">
                    <div className="space-y-1">
                        {folders.map(folder => (
                            <div key={folder.id}>
                                <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 font-medium">
                                    <ChevronRight className="w-3 h-3" />
                                    <Folder className="w-4 h-4" />
                                    {folder.name}
                                </div>
                                <div className="pl-6 space-y-0.5">
                                    {documents.filter(d => d.folderId === folder.id).map(doc => (
                                        <button
                                            key={doc.id}
                                            onClick={() => setActiveDocId(doc.id)}
                                            className={clsx(
                                                "w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all font-medium",
                                                activeDocId === doc.id ? "bg-primary/10 text-primary" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                            )}
                                        >
                                            <FileText className="w-3.5 h-3.5" />
                                            <span className="truncate">{doc.title}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <div className="pt-2">
                            <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Uncategorized</div>
                            <div className="space-y-0.5">
                                {documents.filter(d => !d.folderId).map(doc => (
                                    <button
                                        key={doc.id}
                                        onClick={() => setActiveDocId(doc.id)}
                                        className={clsx(
                                            "w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all font-medium",
                                            activeDocId === doc.id ? "bg-primary/10 text-primary" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                        )}
                                    >
                                        <FileText className="w-3.5 h-3.5" />
                                        <span className="truncate">{doc.title}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Editor Area */}
            <div className="flex-1 flex flex-col min-w-0 bg-white">
                {activeDoc ? (
                    <>
                        <div className="h-16 border-b border-gray-200 flex items-center justify-between px-8">
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span>Documents</span>
                                <ChevronRight className="w-3 h-3" />
                                <span className="text-gray-900 font-medium">{activeDoc.title}</span>
                            </div>
                            <div className="text-xs text-gray-400">
                                Last updated {activeDoc.updatedAt}
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto w-full">
                            <input
                                type="text"
                                value={activeDoc.title}
                                onChange={() => {
                                    // In a real app, we'd update the title separately
                                }}
                                className="w-full bg-transparent text-4xl font-bold text-gray-900 placeholder-gray-400 border-none focus:ring-0 p-0 mb-8 outline-none"
                            />

                            <textarea
                                value={activeDoc.content}
                                onChange={(e) => updateDocument(activeDoc.id, { content: e.target.value })}
                                className="w-full h-[calc(100vh-300px)] bg-transparent text-lg text-gray-700 placeholder-gray-400 border-none focus:ring-0 p-0 resize-none leading-relaxed outline-none"
                                placeholder="Start writing..."
                            />
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                        <FileText className="w-20 h-20 mb-4 opacity-20" />
                        <p className="text-lg">Select a document to view or edit</p>
                    </div>
                )}
            </div>
        </div>
    );
};
