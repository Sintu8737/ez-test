import React, { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import Column from '../Column/Column';
import Card from '../Card/Card';
import { Board, Card as CardType } from '../../types';
import './Board.css';

const initialData: Board = {
  columns: [
    { id: 'todo', title: 'Todo', cardIds: ['1', '2', '3'] },
    { id: 'in-progress', title: 'In Progress', cardIds: ['4', '5'] },
    { id: 'done', title: 'Done', cardIds: ['6'] },
  ],
  cards: [
    { id: '1', title: 'Create initial project plan', columnId: 'todo' },
    { id: '2', title: 'Implement authentication', columnId: 'todo' },
    { id: '3', title: 'Organize project repository', columnId: 'todo' },
    { id: '4', title: 'Set up development environment', columnId: 'in-progress' },
    { id: '5', title: 'Design database schema', columnId: 'in-progress' },
    { id: '6', title: 'Write project documentation', columnId: 'done' },
  ],
};

const BoardComponent: React.FC = () => {
  const [board, setBoard] = useState<Board>(initialData);
  const [activeCard, setActiveCard] = useState<CardType | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const card = board.cards.find((c) => c.id === active.id);
    if (card) {
      setActiveCard(card);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);

    if (!over) return;

    const activeCardId = active.id as string;
    const overId = over.id as string;

    const activeCard = board.cards.find((c) => c.id === activeCardId);
    if (!activeCard) return;

    const activeColumn = board.columns.find((c) => c.cardIds.includes(activeCardId));
    const overColumn = board.columns.find((c) => c.id === overId);

    if (activeColumn && overColumn) {
      const newBoard = { ...board };
      
      const sourceColumnIndex = newBoard.columns.findIndex(c => c.id === activeColumn.id);
      const targetColumnIndex = newBoard.columns.findIndex(c => c.id === overColumn.id);

      const sourceCardIndex = activeColumn.cardIds.indexOf(activeCardId);
      
      newBoard.columns[sourceColumnIndex].cardIds.splice(sourceCardIndex, 1);
      
      if (activeColumn.id === overColumn.id) {
        const overCardIndex = overColumn.cardIds.indexOf(activeCardId);
        if (overCardIndex !== -1) {
          newBoard.columns[sourceColumnIndex].cardIds = arrayMove(
            activeColumn.cardIds,
            sourceCardIndex,
            overCardIndex
          );
        }
      } else {
        newBoard.columns[targetColumnIndex].cardIds.push(activeCardId);
        
        const cardIndex = newBoard.cards.findIndex(c => c.id === activeCardId);
        if (cardIndex !== -1) {
          newBoard.cards[cardIndex].columnId = overColumn.id;
        }
      }

      setBoard(newBoard);
    }
  };

  const handleAddCard = (columnId: string, title: string) => {
    const newCard: CardType = {
      id: Date.now().toString(),
      title,
      columnId,
    };

    setBoard((prev) => ({
      ...prev,
      cards: [...prev.cards, newCard],
      columns: prev.columns.map((column) =>
        column.id === columnId
          ? { ...column, cardIds: [...column.cardIds, newCard.id] }
          : column
      ),
    }));
  };

  const handleDeleteCard = (cardId: string) => {
    setBoard((prev) => ({
      ...prev,
      cards: prev.cards.filter((card) => card.id !== cardId),
      columns: prev.columns.map((column) => ({
        ...column,
        cardIds: column.cardIds.filter((id) => id !== cardId),
      })),
    }));
  };

  const handleUpdateCard = (cardId: string, title: string) => {
    setBoard((prev) => ({
      ...prev,
      cards: prev.cards.map((card) =>
        card.id === cardId ? { ...card, title } : card
      ),
    }));
  };

  return (
    <div className="board">
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="columns-container">
          {board.columns.map((column) => (
            <Column
              key={column.id}
              id={column.id}
              title={column.title}
              cardIds={column.cardIds}
              cards={board.cards}
              onAddCard={handleAddCard}
              onDeleteCard={handleDeleteCard}
              onUpdateCard={handleUpdateCard}
            />
          ))}
        </div>
        <DragOverlay>
          {activeCard ? (
            <Card
              id={activeCard.id}
              title={activeCard.title}
              onDelete={() => {}}
              onUpdate={() => {}}
            />
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default BoardComponent;
