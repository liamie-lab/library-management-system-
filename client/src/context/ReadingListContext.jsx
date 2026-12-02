
import React, { createContext, useContext, useEffect, useReducer } from "react";

const ReadingListContext = createContext();

const initialState = {
  books: JSON.parse(localStorage.getItem("readingList")) || [],
};

function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      if (state.books.some(book => book.id === action.payload.id)) {
        return state;
      }

      return {
        ...state,
        books: [...state.books, action.payload],
      };

    case "REMOVE_BOOK":
      return {
        ...state,
        books: state.books.filter(
          book => book.id !== action.payload
        ),
      };

    case "CLEAR_LIST":
      return {
        ...state,
        books: [],
      };

    case "LOAD_LIST":
      return {
        ...state,
        books: action.payload,
      };

    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [state, dispatch] = useReducer(
    readingListReducer,
    initialState
  );

  useEffect(() => {
    localStorage.setItem(
      "readingList",
      JSON.stringify(state.books)
    );
  }, [state.books]);

  const addBook = book => {
    dispatch({ type: "ADD_BOOK", payload: book });
  };

  const removeBook = bookId => {
    dispatch({ type: "REMOVE_BOOK", payload: bookId });
  };

  const clearList = () => {
    dispatch({ type: "CLEAR_LIST" });
  };

  const loadList = books => {
    dispatch({ type: "LOAD_LIST", payload: books });
  };

  return (
    <ReadingListContext.Provider
      value={{
        books: state.books,
        addBook,
        removeBook,
        clearList,
        loadList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      "useReadingList must be used inside ReadingListProvider"
    );
  }

  return context;
}
