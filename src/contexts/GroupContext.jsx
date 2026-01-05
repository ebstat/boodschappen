import { createContext, useState, useContext, useEffect } from 'react';

const GroupContext = createContext();

const DEFAULT_GROUPS = [
    { id: '1', name: 'Home', items: [] },
    { id: '2', name: 'Camper', items: [] }
];

export const GroupProvider = ({ children }) => {
    const [groups, setGroups] = useState(() => {
        const saved = localStorage.getItem('grocery-groups');
        return saved ? JSON.parse(saved) : DEFAULT_GROUPS;
    });

    const [currentGroupId, setCurrentGroupId] = useState(() => {
        const saved = localStorage.getItem('grocery-current-group');
        return saved || DEFAULT_GROUPS[0].id;
    });

    useEffect(() => {
        localStorage.setItem('grocery-groups', JSON.stringify(groups));
    }, [groups]);

    useEffect(() => {
        localStorage.setItem('grocery-current-group', currentGroupId);
    }, [currentGroupId]);

    const addGroup = (name) => {
        const newGroup = {
            id: crypto.randomUUID(),
            name,
            items: []
        };
        setGroups([...groups, newGroup]);
        setCurrentGroupId(newGroup.id);
    };

    const selectGroup = (id) => {
        setCurrentGroupId(id);
    };

    const addItem = (name, quantity = 1, unit = 'pcs') => {
        setGroups(prevGroups => prevGroups.map(group => {
            if (group.id === currentGroupId) {
                // Check if item already exists
                const existingItem = group.items.find(i => i.name.toLowerCase() === name.toLowerCase());
                if (existingItem) {
                    return {
                        ...group,
                        items: group.items.map(i =>
                            i.id === existingItem.id
                                ? { ...i, quantity: i.quantity + quantity }
                                : i
                        )
                    };
                }

                return {
                    ...group,
                    items: [
                        ...group.items,
                        {
                            id: crypto.randomUUID(),
                            name,
                            quantity,
                            unit,
                            checked: false
                        }
                    ]
                };
            }
            return group;
        }));
    };

    const toggleItem = (itemId) => {
        setGroups(prevGroups => prevGroups.map(group => {
            if (group.id === currentGroupId) {
                return {
                    ...group,
                    items: group.items.map(item =>
                        item.id === itemId ? { ...item, checked: !item.checked } : item
                    )
                };
            }
            return group;
        }));
    };

    const deleteItem = (itemId) => {
        setGroups(prevGroups => prevGroups.map(group => {
            if (group.id === currentGroupId) {
                return {
                    ...group,
                    items: group.items.filter(item => item.id !== itemId)
                };
            }
            return group;
        }));
    };

    const currentGroup = groups.find(g => g.id === currentGroupId) || groups[0];

    return (
        <GroupContext.Provider value={{
            groups,
            currentGroup,
            currentGroupId,
            addGroup,
            selectGroup,
            addItem,
            toggleItem,
            deleteItem
        }}>
            {children}
        </GroupContext.Provider>
    );
};

export const useGroup = () => useContext(GroupContext);
