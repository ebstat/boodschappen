import { useGroup } from '../contexts/GroupContext';
import '../styles/GroceryList.css';

export function GroceryList() {
    const { currentGroup, toggleItem, deleteItem } = useGroup();

    if (!currentGroup) return null;

    return (
        <div className="grocery-list">
            {currentGroup.items.length === 0 ? (
                <div className="empty-state">
                    <p>Box is empty. Add some goodies!</p>
                </div>
            ) : (
                <ul className="items-list">
                    {currentGroup.items.map(item => (
                        <li key={item.id} className={`item-row ${item.checked ? 'checked' : ''}`}>
                            <div
                                className="item-content"
                                onClick={() => toggleItem(item.id)}
                            >
                                <div className="checkbox">
                                    {item.checked && <span>✓</span>}
                                </div>
                                <div className="item-details">
                                    <span className="item-name">{item.name}</span>
                                    <span className="item-quantity">{item.quantity} {item.unit}</span>
                                </div>
                            </div>
                            <button
                                className="delete-btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteItem(item.id);
                                }}
                            >
                                ×
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
