import { useState } from 'react';
import { useGroup } from '../contexts/GroupContext';
import '../styles/GroupSelector.css';

export function GroupSelector() {
    const { groups, currentGroupId, selectGroup, addGroup } = useGroup();
    const [isAdding, setIsAdding] = useState(false);
    const [newGroupName, setNewGroupName] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (newGroupName.trim()) {
            addGroup(newGroupName.trim());
            setNewGroupName('');
            setIsAdding(false);
        }
    };

    return (
        <div className="group-selector">
            <div className="groups-list">
                {groups.map(group => (
                    <button
                        key={group.id}
                        className={`group-chip ${group.id === currentGroupId ? 'active' : ''}`}
                        onClick={() => selectGroup(group.id)}
                    >
                        {group.name}
                    </button>
                ))}
                <button
                    className="add-group-btn"
                    onClick={() => setIsAdding(true)}
                    aria-label="Create new group"
                >
                    +
                </button>
            </div>

            {isAdding && (
                <div className="modal-overlay" onClick={() => setIsAdding(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>New List</h3>
                        <form onSubmit={handleAdd}>
                            <input
                                autoFocus
                                type="text"
                                value={newGroupName}
                                onChange={e => setNewGroupName(e.target.value)}
                                placeholder="List Name (e.g. Work)"
                                className="modal-input"
                            />
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setIsAdding(false)}>Cancel</button>
                                <button type="submit" className="btn-primary" disabled={!newGroupName.trim()}>Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
