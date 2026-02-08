export interface Card {
  id: string;
  title: string;
  columnId: string;
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

export interface Board {
  columns: Column[];
  cards: Card[];
}

export type DragEndEvent = {
  active: {
    id: string;
  };
  over: {
    id: string;
  } | null;
};
