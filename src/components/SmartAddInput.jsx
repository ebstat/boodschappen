import { useState, useMemo } from 'react';
import { useGroup } from '../contexts/GroupContext';
import '../styles/SmartAddInput.css';

const UNITS = ['pcs', 'kg', 'g', 'l', 'ml', 'pack', 'can', 'bottle', 'jar'];

// Basic starter list
const COMMON_ITEMS = [
    'Milk', 'Bread', 'Eggs', 'Cheese', 'Butter', 'Apples', 'Bananas', 'Potatoes',
    'Onions', 'Tomatoes', 'Chicken', 'Beef', 'Pasta', 'Rice', 'Coffee', 'Tea',
    'Toilet Paper', 'Soap', 'Shampoo', 'Toothpaste'
];

export function SmartAddInput() {
    const { addItem, groups } = useGroup();
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [unit, setUnit] = useState('pcs');
    const [isExpanded, setIsExpanded] = useState(false);
    const [suggestions, setSuggestions] = useState([]);

    // Collect all unique item names from all groups + common items
    const allKnownItems = useMemo(() => {
        const historicalItems = groups.flatMap(g => g.items.map(i => i.name));
        return [...new Set([...COMMON_ITEMS, ...historicalItems])];
    }, [groups]);

    const handleNameChange = (e) => {
        const val = e.target.value;
        setName(val);

        if (val.length > 0) {
            const match = val.toLowerCase();
            const filtered = allKnownItems
                .filter(item => item.toLowerCase().includes(match))
                .slice(0, 5); // Limit suggestions
            setSuggestions(filtered);
        } else {
            setSuggestions([]);
        }
    };

    const selectSuggestion = (suggestion) => {
        setName(suggestion);
        setSuggestions([]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            addItem(name.trim(), Number(quantity), unit);
            setName('');
            setQuantity(1);
            setUnit('pcs');
            setSuggestions([]);
            setIsExpanded(false);
        }
    };

    return (
        <form className={`smart-add-container ${isExpanded ? 'expanded' : ''}`} onSubmit={handleSubmit}>
            {suggestions.length > 0 && isExpanded && (
                <ul className="suggestions-list">
                    {suggestions.map(s => (
                        <li key={s} onClick={() => selectSuggestion(s)}>{s}</li>
                    ))}
                </ul>
            )}

            <div className="input-row">
                <input
                    type="text"
                    className="main-input"
                    placeholder="Add item..."
                    value={name}
                    onChange={handleNameChange}
                    onFocus={() => setIsExpanded(true)}
                    // Delay blur to allow suggestion click
                    onBlur={() => setTimeout(() => setSuggestions([]), 200)}
                />
                <button
                    type="submit"
                    className="add-btn"
                    disabled={!name.trim()}
                >
                    {isExpanded ? 'Add' : '+'}
                </button>
            </div>

            {isExpanded && (
                <div className="details-row">
                    <div className="quantity-control">
                        <button type="button" onClick={() => setQuantity(Math.max(0.5, quantity - 0.5))}>-</button>
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(Number(e.target.value))}
                            step="0.5"
                            min="0.5"
                        />
                        <button type="button" onClick={() => setQuantity(quantity + 0.5)}>+</button>
                    </div>

                    <select value={unit} onChange={(e) => setUnit(e.target.value)} className="unit-select">
                        {UNITS.map(u => (
                            <option key={u} value={u}>{u}</option>
                        ))}
                    </select>
                </div>
            )}
        </form>
    );
}
