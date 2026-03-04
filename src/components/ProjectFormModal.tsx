import React, { useState } from 'react';
import Modal from './Modal';

interface ProjectFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (project: { name: string; description: string }) => void;
}

export default function ProjectFormModal({ isOpen, onClose, onSubmit }: ProjectFormModalProps) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        onSubmit({ name: name.trim(), description: description.trim() });
        setName('');
        setDescription('');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Project">
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label" htmlFor="project-name">Project Name</label>
                    <input
                        id="project-name"
                        type="text"
                        className="form-input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Marketing Campaign"
                        autoFocus
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="project-desc">Description (optional)</label>
                    <textarea
                        id="project-desc"
                        className="form-textarea"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Briefly describe the project goals..."
                    />
                </div>

                <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Create Project</button>
                </div>
            </form>
        </Modal>
    );
}
